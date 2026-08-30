#!/usr/bin/env nbb
;; verify_sources.cljs — re-fetch every citation in catalog.edn and check that
;; it still says what the catalog says it says.
;;
;; A citation that 200s is not a verified citation. Pages get rewritten, API
;; fields get renamed, and a link that still resolves while no longer carrying
;; the claim is worse than no link at all, because it reads as evidence. So
;; each source declares :source/expect-quotes and this checks them.
;;
;; Three outcomes, three exit codes. The third one matters:
;;
;;   0  every citation was reached AND matched
;;   1  a citation was reached and did NOT match  (a real defect: fix the
;;      catalog, or the claim that rests on it)
;;   2  a citation could not be reached at all, or there was nothing to check
;;      (NOT a pass. "I could not measure" and "I measured and it was fine"
;;      must not leave by the same exit.)
;;
;; Usage:  nbb bin/verify_sources.cljs [--catalog catalog.edn] [--quiet]

(ns verify-sources
  (:require [clojure.edn :as edn]
            [clojure.string :as str]
            ["fs" :as fs]
            ["path" :as path]))

(def argv (vec (drop 2 (js->clj (.-argv js/process)))))

(defn- flag-value [name default]
  (let [i (.indexOf argv name)]
    (if (and (nat-int? i) (>= i 0) (< (inc i) (count argv))) (nth argv (inc i)) default)))

(def quiet? (boolean (some #{"--quiet"} argv)))

(def catalog-path
  (flag-value "--catalog"
              (path/join (path/dirname (path/dirname (or (first (filter #(str/ends-with? % "verify_sources.cljs")
                                                                        (js->clj (.-argv js/process))))
                                                         "bin/verify_sources.cljs")))
                         "catalog.edn")))

;; ---------------------------------------------------------------------------
;; Matching
;; ---------------------------------------------------------------------------

(defn- normalise
  "Strip HTML tags and collapse whitespace.

  Without this the checker gives FALSE NEGATIVES on every documentation page:
  the sentences it quotes are real, but the rendered HTML puts markup between
  their halves, so a byte-for-byte search of the raw payload misses them. The
  fix belongs here rather than in the citation — shortening the quote until it
  happens to fit inside one tag would weaken exactly the thing being checked."
  [s]
  (-> s (str/replace #"<[^>]*>" " ") (str/replace #"\s+" " ")))

(defn- contains-quote?
  "Raw first, then tag-stripped. JSON payloads match raw; HTML matches stripped."
  [raw norm q]
  (or (str/includes? raw q) (str/includes? norm q)))

;; ---------------------------------------------------------------------------
;; Fetching
;; ---------------------------------------------------------------------------

(defn- fetch-one [url ua]
  (-> (js/fetch url #js {:headers #js {"User-Agent" ua "Api-User-Agent" ua}
                         :signal (js/AbortSignal.timeout 25000)})
      (.then (fn [res] (-> (.text res)
                           (.then (fn [t] {:status (.-status res) :body t})))))
      (.catch (fn [e] {:error (or (.-message e) (str e))}))))

(defn- check
  "One citation. Returns {:id :verdict #{:ok :fail :unreachable} :why}."
  [{:keys [id url expect-status expect-quotes role]} ua]
  (-> (fetch-one url ua)
      (.then
       (fn [{:keys [status body error]}]
         (cond
           error
           {:id id :url url :verdict :unreachable :why (str "could not reach: " error)}

           (not= status expect-status)
           {:id id :url url :verdict :fail
            :why (str "expected HTTP " expect-status ", got " status)}

           :else
           (let [norm (normalise body)
                 missing (vec (remove #(contains-quote? body norm %) expect-quotes))]
             (if (seq missing)
               {:id id :url url :verdict :fail
                :why (str "HTTP " status " as expected, but the payload no longer contains: "
                          (str/join " | " (map pr-str missing)))}
               {:id id :url url :verdict :ok :role role
                :why (str "HTTP " status ", " (count expect-quotes) " quote(s) present")})))))))

;; ---------------------------------------------------------------------------

(defn- citations
  "Sources and boundary probes, flattened into one shape. Probes carry the
   dataset's refetch boundary and are checked exactly like sources — including
   the ones whose expected status is 404, which is their whole point."
  [cat]
  (concat
   (for [s (:catalog/sources cat)]
     {:id (:source/id s) :url (:source/url s)
      :expect-status (:source/expect-status s)
      :expect-quotes (or (:source/expect-quotes s) [])
      :role (:source/role s)})
   (for [p (get-in cat [:catalog/boundary :boundary/probes])]
     {:id (:probe/id p) :url (:probe/url p)
      :expect-status (:probe/expect-status p)
      :expect-quotes (or (:probe/expect-quotes p) [])
      :role (:probe/means p)})))

(defn- run-sequentially
  "One request at a time. The Analytics API access policy asks callers to wait
   for each request to finish before sending the next."
  [items ua]
  (reduce (fn [p item]
            (.then p (fn [acc] (.then (check item ua) #(conj acc %)))))
          (js/Promise.resolve [])
          items))

(defn -main []
  (when-not (fs/existsSync catalog-path)
    (println (str "REFUSING to report a pass: no catalog at " catalog-path))
    (.exit js/process 2))
  (let [cat  (edn/read-string (fs/readFileSync catalog-path "utf8"))
        ua   (:catalog/user-agent cat)
        items (vec (citations cat))]
    (when (empty? items)
      (println "REFUSING to report a pass: the catalog declares 0 citations.")
      (.exit js/process 2))
    (when-not quiet?
      (println (str "catalog " (:catalog/id cat)
                    "  verified-on " (:catalog/verified-on cat)
                    "  citations " (count items))))
    (-> (run-sequentially items ua)
        (.then
         (fn [results]
           (let [by (group-by :verdict results)
                 ok (count (:ok by)) bad (count (:fail by)) un (count (:unreachable by))]
             (when-not quiet?
               (doseq [r results]
                 (println (str "  " (case (:verdict r) :ok "OK  " :fail "FAIL" :unreachable "????")
                               "  " (name (:id r)) " — " (:why r))))
               (println))
             ;; Evidence floor: say how many were actually checked, so that
             ;; "checked nothing" cannot be read as "found nothing wrong".
             (println (str "CHECKED\t" (count items) "\tok=" ok "\tfail=" bad "\tunreachable=" un))
             (cond
               (pos? bad)
               (do (println "FAIL: a citation no longer supports the claim that rests on it.")
                   (.exit js/process 1))
               (pos? un)
               (do (println (str "UNVERIFIED: " un " citation(s) could not be reached. "
                                 "This is not a pass — nothing was learned about them."))
                   (.exit js/process 2))
               :else
               (do (println "OK: every citation resolved and still says what the catalog says it says.")
                   (.exit js/process 0)))))))))

(-main)

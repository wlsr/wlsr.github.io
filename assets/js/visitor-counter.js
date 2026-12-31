(function () {
	"use strict";

	var NAMESPACE = "wlsr.github.io";
	var KEY = "visits";
	var STORAGE_CACHE = "portfolio_vc_cached";
	var SESSION_COUNTED = "portfolio_vc_session_hit";

	function formatNumber(n) {
		return Number(n).toLocaleString("en-US");
	}

	function animateCount(el, target) {
		var end = Number(target);
		if (!isFinite(end) || end < 0) {
			el.textContent = "—";
			return;
		}
		var duration = 700;
		var startTime = performance.now();
		var startVal = Math.max(0, Math.floor(end * 0.65));

		function frame(now) {
			var progress = Math.min((now - startTime) / duration, 1);
			var eased = 1 - Math.pow(1 - progress, 3);
			var current = Math.round(startVal + (end - startVal) * eased);
			el.textContent = formatNumber(current);
			if (progress < 1) {
				requestAnimationFrame(frame);
			}
		}

		requestAnimationFrame(frame);
	}

	function initVisitorCounter() {
		var counterEl = document.getElementById("visitor-count");
		if (!counterEl) return;

		var cached = null;
		try {
			cached = localStorage.getItem(STORAGE_CACHE);
		} catch (e) {
			cached = null;
		}

		if (cached && !isNaN(Number(cached))) {
			counterEl.textContent = formatNumber(Number(cached));
		}

		var alreadyCounted = false;
		try {
			alreadyCounted = sessionStorage.getItem(SESSION_COUNTED) === "1";
		} catch (e) {
			alreadyCounted = false;
		}

		// Abacus API (free, no-auth): /hit increments, /get reads without incrementing
		var endpoint = alreadyCounted
			? "https://abacus.jasoncameron.dev/get/" + NAMESPACE + "/" + KEY
			: "https://abacus.jasoncameron.dev/hit/" + NAMESPACE + "/" + KEY;

		fetch(endpoint, { method: "GET", cache: "no-store" })
			.then(function (res) {
				if (!res.ok) throw new Error("Counter API error: " + res.status);
				return res.json();
			})
			.then(function (data) {
				var value = typeof data.value === "number" ? data.value : data.count;
				if (typeof value === "number") {
					try {
						localStorage.setItem(STORAGE_CACHE, String(value));
						sessionStorage.setItem(SESSION_COUNTED, "1");
					} catch (e) {
						// Ignore storage restrictions
					}
					animateCount(counterEl, value);
				} else if (!cached) {
					counterEl.textContent = "—";
				}
			})
			.catch(function (err) {
				if (window.console && console.warn) {
					console.warn("Visitor counter unavailable:", err);
				}
				if (!cached) {
					counterEl.textContent = "—";
				}
			});
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initVisitorCounter);
	} else {
		initVisitorCounter();
	}
})();

function _todayKeyDate() {
	const d = new Date();
	const yyyy = d.getFullYear();
	const mm = String(d.getMonth() + 1).padStart(2, "0");
	const dd = String(d.getDate()).padStart(2, "0");
	return `${yyyy}-${mm}-${dd}`;
}

export function loadDailyValue(key, defaultValue) {
	if (typeof window === "undefined" || !window.localStorage)
		return defaultValue;
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return defaultValue;
		const parsed = JSON.parse(raw);
		if (!parsed || typeof parsed !== "object") return defaultValue;
		if (parsed.date === _todayKeyDate()) {
			return parsed.value;
		}
		// different day -> reset
		return defaultValue;
	} catch (err) {
		return defaultValue;
	}
}

export function saveDailyValue(key, value) {
	if (typeof window === "undefined" || !window.localStorage) return;
	try {
		const payload = {
			date: _todayKeyDate(),
			value,
		};
		localStorage.setItem(key, JSON.stringify(payload));
	} catch (err) {
		// swallow storage errors silently
	}
}

"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { wordDiff } from "../suggest.js";
export const DEFAULT_SUGGESTION_LABELS = {
    heading: (label) => `Suggestion: ${label}`,
    accept: "Use this",
    reject: "Keep mine",
    pick: "Pick one",
    added: "added",
    removed: "removed",
};
/**
 * A proposal from writing help, shown as what changes. Nothing reaches the
 * text until the writer taps "Use this"; "Keep mine" drops it. Options (a few
 * titles) are one list of equal rows, the first chosen. The host applies the
 * choice with `applySuggestion`, which refuses when the text moved on.
 */
export function SuggestionCard({ suggestion, onAccept, onReject, busy = false, labels: overrides, }) {
    const labels = { ...DEFAULT_SUGGESTION_LABELS, ...overrides };
    const options = suggestion.options?.length
        ? suggestion.options
        : [suggestion.after];
    const [chosen, setChosen] = useState(0);
    const after = options[chosen] ?? suggestion.after;
    const insertion = suggestion.before === "";
    return (_jsxs("section", { className: "wk-suggestion", "aria-label": labels.heading(suggestion.label), children: [_jsx("h2", { className: "wk-panel-title", children: labels.heading(suggestion.label) }), options.length > 1 ? (_jsxs("fieldset", { className: "wk-options", children: [_jsx("legend", { className: "wk-meta", children: labels.pick }), options.map((option, i) => (_jsxs("label", { className: "wk-option", children: [_jsx("input", { type: "radio", name: `wk-suggestion-${suggestion.id}`, checked: chosen === i, onChange: () => setChosen(i) }), _jsx("span", { children: option })] }, `${i}-${option}`)))] })) : (_jsx("div", { className: "wk-diff", children: insertion ? (_jsx("ins", { children: after })) : (wordDiff(suggestion.before, after).map((part, i) => part.kind === "same" ? (_jsx("span", { children: part.text }, i)) : part.kind === "added" ? (_jsx("ins", { title: labels.added, children: part.text }, i)) : (_jsx("del", { title: labels.removed, children: part.text }, i)))) })), _jsxs("div", { className: "wk-actions-row", children: [_jsx("button", { type: "button", className: "wk-btn wk-btn-primary", disabled: busy, onClick: () => onAccept(after), children: labels.accept }), _jsx("button", { type: "button", className: "wk-btn", disabled: busy, onClick: onReject, children: labels.reject })] })] }));
}

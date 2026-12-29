
export const complaintCategories = [
    "Garbage Dump",
    "Pothole",
    "Streetlight",
    "Water Leak",
    "Other",
];

// Mock AI suggestion generator
export const generateAISuggestion = ({
    category,
    description,
    severity,
}) => {
    const text = description.toLowerCase();

    let suggestedCategory = category;
    let suggestedSeverity = severity;
    let suggestion = "Your complaint details look appropriate.";

    if (
        text.includes("garbage") ||
        text.includes("waste") ||
        text.includes("dustbin")
    ) {
        suggestedCategory = "Garbage Dump";
        suggestion = "This appears to be a public waste or garbage issue.";
    } else if (
        text.includes("pothole") ||
        text.includes("road") ||
        text.includes("crack")
    ) {
        suggestedCategory = "Pothole";
        suggestion = "This appears to be a road damage issue.";
    } else if (
        text.includes("light") ||
        text.includes("dark") ||
        text.includes("streetlight")
    ) {
        suggestedCategory = "Streetlight";
        suggestion = "This appears to be a streetlight-related issue.";
    } else if (
        text.includes("water") ||
        text.includes("leak") ||
        text.includes("pipe")
    ) {
        suggestedCategory = "Water Leak";
        suggestion = "This appears to be a water leakage issue.";
    }

    if (
        text.includes("danger") ||
        text.includes("accident") ||
        text.includes("emergency")
    ) {
        suggestedSeverity = "High";
    }

    return {
        suggestedCategory,
        suggestedSeverity,
        suggestion,
    };
};

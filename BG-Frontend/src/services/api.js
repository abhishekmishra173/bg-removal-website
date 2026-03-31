export const getCredits = async () => {
  try {
    const response = await fetch("/credits");

    if (!response.ok) {
      // If it's a 404 or 500, we "catch" it here
      console.warn(
        `Credit API returned ${response.status}. Using 0 as fallback.`
      );
      return 0;
    }

    const data = await response.json();
    return data.amount || 0;
  } catch (err) {
    console.error("Network error fetching credits:", err);
    return 0;
  }
};

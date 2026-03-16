const API_URL = "https://ll.thespacedevs.com/2.3.0";

export async function getAllLaunches() {
  try {
    const response = await fetch(`${API_URL}/launches/?limit=10&mode=list`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data.results ?? [];
  } catch (error) {
    console.error("Error loading launches:", error);
    return [];
  }
}

export async function getLaunchById(id) {
  try {
    const response = await fetch(`${API_URL}/launches/${id}/`);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error loading launch:", error);
    return null;
  }
}
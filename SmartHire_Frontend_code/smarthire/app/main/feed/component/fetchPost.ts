export const fetchPostsid = async (token: string) => {
  const apiUrl: string = "http://localhost:8005/api/v1/feed/getpostIds";
  try {
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        'Cache-Control': 'no-store',
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
      throw new Error("Failed to fetch posts");
    }
    const data = await response.json();

    return data;
  } catch (error) {
    return []
    // console.error("Error fetching posts:", error);
  }
};

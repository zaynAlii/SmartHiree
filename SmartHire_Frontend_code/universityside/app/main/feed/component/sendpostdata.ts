export const sendpostdata = async (token: string, postData: any, timezone: string, localTime: string) => {
    const formData = new FormData();
    formData.append('fale', postData.fale); //  postData.file contains the file to be uploaded
    // formData.append('description', postData.description); // Add other post data as needed
  
    const url = new URL('http://localhost:8000/api/v1/posts/createpost');
    url.searchParams.append('timezone', timezone);
    url.searchParams.append('localTime', localTime);
  
    try {
      const response = await fetch(url.toString(), {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });
  
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.detail || 'Failed to create post');
      }
  
      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error creating post:', (error as { message: string }).message);
      return (error as { message: string }).message;
    }
  };
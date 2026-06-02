const API_URL = 'http://localhost:3000/api';

export async function submitContact(formData) {
  const response = await fetch(`${API_URL}/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Something went wrong');
  return data;
}

export async function getProjects() {
  const response = await fetch(`${API_URL}/projects`);
  const data = await response.json();
  return data;
}

export async function getBlogs() {
  const response = await fetch(`${API_URL}/blogs`);
  const data = await response.json();
  return data;
}
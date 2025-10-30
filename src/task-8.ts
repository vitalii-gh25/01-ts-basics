import axios from "axios";

//  Описуємо інтерфейс поста
interface Post {
  id: number;
  title: string;
  body: string;
}

//  Типізуємо запит axios.get, вказуючи, що API повертає масив Post[]
async function fetchPosts(): Promise<Post[]> {
  const response = await axios.get<Post[]>(
    "https://jsonplaceholder.typicode.com/posts"
  );
  return response.data;
}

//  Використання функції
fetchPosts().then((posts) => {
  console.log(posts[0].title);
});

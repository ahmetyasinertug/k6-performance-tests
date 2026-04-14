import http from "k6/http";
import { check, group, sleep } from "k6";

export const options = {
  vus: 5,
  duration: "30s",
};

const BASE_URL = "https://jsonplaceholder.typicode.com";

const HEADERS = { "Content-Type": "application/json" };

export default function () {

  group(" Post CRUD İşlemleri", function () {

    // CREATE
    const newPost = JSON.stringify({
      title:  "k6 Test Gönderisi",
      body:   "Bu bir performans testi payload'ı",
      userId: 1,
    });

    const createRes = http.post(`${BASE_URL}/posts`, newPost, {
      headers: HEADERS,
    });

    check(createRes, {
      " POST 201 döndü":   (r) => r.status === 201,
      " ID atandı":        (r) => JSON.parse(r.body).id !== undefined,
      " Title eşleşiyor":  (r) => JSON.parse(r.body).title === "k6 Test Gönderisi",
    });

    sleep(0.5);

    // READ
    const readRes = http.get(`${BASE_URL}/posts/1`);
    check(readRes, {
      " GET 200 döndü": (r) => r.status === 200,
    });

    sleep(0.5);

    // UPDATE
    const updatedPost = JSON.stringify({ title: "Güncellenmiş Başlık" });
    const updateRes = http.patch(`${BASE_URL}/posts/1`, updatedPost, {
      headers: HEADERS,
    });
    check(updateRes, {
      " PATCH 200 döndü": (r) => r.status === 200,
    });

    sleep(0.5);

    // DELETE
    const deleteRes = http.del(`${BASE_URL}/posts/1`);
    check(deleteRes, {
      " DELETE 200 döndü": (r) => r.status === 200,
    });
  });

  sleep(1);
}
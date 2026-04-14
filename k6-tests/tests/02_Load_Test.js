import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  stages: [
    { duration: "30s", target: 10 }, // 0'dan 10 kullanıcıya 
    { duration: "1m",  target: 10 }, // 1 dakika boyunca 10 kullanıcıda 
    { duration: "20s", target: 0  }, // cool down
  ],

  thresholds: {
    http_req_duration: ["p(95)<500"], // %95 istek 500ms altında olmalı
    http_req_failed:   ["rate<0.01"], // Hata oranı %1 den az olmalı
    checks:            ["rate>0.99"], // Check'lerin %99 u geçmeli
  },
};

const BASE_URL = "https://jsonplaceholder.typicode.com";

export default function () {
  // Senaryo 1: Post listesini çek
  const listResponse = http.get(`${BASE_URL}/posts`);
  check(listResponse, {
    " Liste 200 döndü":      (r) => r.status === 200,
    " 100 post geldi":       (r) => JSON.parse(r.body).length === 100,
    " Hızlı yanıt (<800ms)": (r) => r.timings.duration < 800,
  });

  sleep(1);

  const id = Math.floor(Math.random() * 100) + 1; // 1-100 arası random
  const detailResponse = http.get(`${BASE_URL}/posts/${id}`);
  check(detailResponse, {
    " Detay 200 döndü":   (r) => r.status === 200,
    " ID doğru geldi":    (r) => JSON.parse(r.body).id === id,
  });

  sleep(1);
}
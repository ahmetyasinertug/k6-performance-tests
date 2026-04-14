import http from "k6/http";
import { check, sleep } from "k6";

export const options = {
  vus: 1,          // 1 kullanıcı
  duration: "10s", // Çalışma süresi 10s
};

export default function () { // Test fonksiyonu

    const BASE_URL = "https://jsonplaceholder.typicode.com";

  // GET isteği at
  const response = http.get(`${BASE_URL}/posts/1`);

  // Doğrulama (assertion) yap
  check(response, {
    " Status 200 döndü":     (r) => r.status === 200,
    " Response süresi < 1s": (r) => r.timings.duration < 1000,
    " Body boş değil":       (r) => r.body.length > 0,
  });

  sleep(1); 
}
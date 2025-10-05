import { API, authHeader } from "./api";

export async function getWardrobe() {
  const headers = await authHeader();
  const res = await API.get("/api/wardrobe/", { headers });
  return res.data;
}

export async function addToWardrobe(productId) {
  const headers = await authHeader();
  const res = await API.post("/api/wardrobe/add/", { product: productId }, { headers });
  return res.data;
}

export async function getResaleListings() {
  const headers = await authHeader();
  const res = await API.get("/api/resale/", { headers });
  return res.data;
}

export async function createResale(productId, price, condition) {
  const headers = await authHeader();
  const res = await API.post(
    "/api/resale/",
    { product: productId, price, condition },
    { headers }
  );
  return res.data;
}

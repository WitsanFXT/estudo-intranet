// ======================================
// API CENTRAL DA INTRANET
// ======================================

const API = {
  baseURL: "",

  async get(endpoint) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`);

      if (!response.ok) {
        throw new Error(`Erro ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Erro GET:", endpoint, error);

      return null;
    }
  },

  async post(endpoint, data) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Erro ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Erro POST:", endpoint, error);

      return null;
    }
  },

  async put(endpoint, data) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error(`Erro ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Erro PUT:", endpoint, error);

      return null;
    }
  },

  async delete(endpoint) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Erro ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error("Erro DELETE:", endpoint, error);

      return null;
    }
  },
};

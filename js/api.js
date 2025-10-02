export async function fetchPreoperacionales() {
    try {
        const response = await fetch("https://74pbcspn-3017.use2.devtunnels.ms/personal");
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const respuesta = await response.json();
        return respuesta;
    } catch (error) {
        console.error("Error fetching preoperacionales data:", error);
        return null;
    }
}
import url from "./url";

export async function getClient(token: string, id_client: number) {
    try {
        const response = await fetch(url + "client/info", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ id_client }),
        });
        const data = await response.json();
        console.log(data.prenom);

        return data.prenom as string;
    } catch (err) {
        console.error(err);
    }
}

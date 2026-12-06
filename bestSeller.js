async function loadBestSellers() {

    const { data, error } = await supabaseClient
        .from("products")
        .select("*")
        .eq("featured", true)
        .order("created_at", {
            ascending: false
        })
        .limit(4);

    if (error) {
        console.error("BEST SELLER ERROR:", error);
        return;
    }

    const grid = document.getElementById(
        "bestSellerGrid"
    );

    if (!grid) return;

    grid.innerHTML = "";

    data.forEach((product) => {

        grid.innerHTML += `
            <div class="card">

                <img
                    src="${product.image_url}"
                    alt="${product.name}">

                <span>$ ${product.price}</span>
                
                <h3>${product.name}</h3>

                <p>${product.description}</p>


            </div>
        `;

    });

}

loadBestSellers();
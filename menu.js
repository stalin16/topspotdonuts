async function loadMenu() {

    const { data, error } = await supabaseClient
        .from("products")
        .select("*");

    if (error) {
        console.error("Supabase Error:", error);
        return;
    }

    const menuGrid = document.getElementById("menuGrid");

    menuGrid.innerHTML = "";

    data.forEach(product => {

        menuGrid.innerHTML += `
            <div class="menu-card">

                <img
                    src="${product.image_url}"
                    alt="${product.name}"
                    onerror="this.src='images/testimg.jpeg'">
                
                    <span>$ ${product.price}</span>
                
                <h3>${product.name}</h3>

                <p>${product.description}</p>

                

            </div>
        `;

    });

}

loadMenu();
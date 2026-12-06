async function login(){

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    const { error } =
    await supabaseClient.auth.signInWithPassword({
        email,
        password
    });

    if(error){

        alert("Login failed");

        console.error(error);

        return;
    }

    checkAuth();

}

async function logout(){

    await supabaseClient.auth.signOut();

    location.reload();

}

async function checkAuth(){

    const {
        data:{session}
    } =
    await supabaseClient.auth.getSession();

    if(session){

        document.getElementById(
            "loginSection"
        ).style.display = "none";

        document.getElementById(
            "adminSection"
        ).style.display = "block";

        loadProducts();

    }

}

const form =
document.getElementById("productForm");

form?.addEventListener(
"submit",
async(e)=>{

    e.preventDefault();

    const imageFile =
    document.getElementById(
        "imageFile"
    ).files[0];

    if(!imageFile){

        alert("Choose image");

        return;
    }

    const fileName =
    `${Date.now()}-${imageFile.name}`;

    const {
        error:uploadError
    } =
    await supabaseClient
    .storage
    .from("products")
    .upload(
        fileName,
        imageFile
    );

    if(uploadError){

        console.error(uploadError);

        return;
    }

    const imageUrl =
`${SUPABASE_URL}/storage/v1/object/public/products/${fileName}`;

    const { error } =
    await supabaseClient
    .from("products")
    .insert([{

        name:
        document.getElementById("name").value,

        description:
        document.getElementById(
            "description"
        ).value,

        price:
        document.getElementById(
            "price"
        ).value,

        image_url:imageUrl,

        featured:
        document.getElementById(
            "featured"
        ).checked

    }]);

    if(error){

        console.error(error);

        alert("Database save failed");

        return;
    }

    alert("Product Added ✅");

    form.reset();

    loadProducts();

});

async function loadProducts(){

    const { data } =
    await supabaseClient
    .from("products")
    .select("*")
    .order(
        "created_at",
        {ascending:false}
    );

    const container =
    document.getElementById(
        "productList"
    );

    container.innerHTML="";

    data.forEach(product=>{

        container.innerHTML += `
        <div class="admin-card">

            <img
            src="${product.image_url}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <span>${product.price}</span>

            <button
            class="delete-btn"
            onclick="deleteProduct(${product.id})">

            Delete

            </button>

        </div>
        `;

    });

}

async function deleteProduct(id){

    if(!confirm(
        "Delete product?"
    )) return;

    await supabaseClient
    .from("products")
    .delete()
    .eq("id",id);

    loadProducts();

}

checkAuth();
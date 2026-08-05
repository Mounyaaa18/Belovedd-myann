<script>
function checkPassword(){
    const password =
    document.getElementById("password").value
    .toLowerCase()
    .replace(/\s+/g,'');

    if(password==="dudububu"){

        window.location.href="index.html";

    }else{

        document.getElementById("message").innerHTML=
        "Hmm... that's not our story. ❤️";

    }

}
</script>
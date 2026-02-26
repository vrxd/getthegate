let c = 0;

function send(){
    let input = document.getElementById("msg");
    let m = input.value.toLowerCase().trim();
    let r = document.getElementById("response");

    if(!m){
        r.innerHTML = "System ignores silence.";
        return;
    }

    c++;
    input.value = ""; // clear input so user sees action

    // subtle feedback counter
    let status = "<br><small style='opacity:0.6'>Interaction: " + c + "</small>";

    if(c < 3){
        r.innerHTML = "try one more time" + status;
        return;
    }

    if(c === 3){
        r.innerHTML = "FLAG{almost_real_flag}" + status;
        return;
    }

    if(c === 4){
        r.innerHTML = "Interesting... maybe something in the files?" + status;
        return;
    }

    if(c >= 5 && (m.includes("echo") || m.includes("pattern"))){

        r.innerHTML = "Decoding layers..." + status;

        fetch("data.bin")
        .then(res => res.text())
        .then(d => {
            let a = atob(d.trim());
            let b = atob(a);
            let final = b.split("").reverse().join("");

            setTimeout(() => {
                r.innerHTML = final + status;
            }, 700);
        });

    } else {
        r.innerHTML = "You are close. Think deeper." + status;
    }
}
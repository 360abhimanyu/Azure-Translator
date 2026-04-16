async function translateText() {
  const key = document.getElementById("key").value;
  const region = document.getElementById("region").value;
  const text = document.getElementById("inputText").value;

  const selectedLangs = Array.from(document.querySelectorAll('input[type="checkbox"]:checked'))
                            .map(cb => cb.value);

  if (selectedLangs.length === 0 || selectedLangs.length > 5) {
    alert("Select up to 5 languages");
    return;
  }

  const endpoint = "https://api.cognitive.microsofttranslator.com/translate?api-version=3.0";

  let params = selectedLangs.map(lang => `&to=${lang}`).join("");

  try {
    const response = await fetch(endpoint + params, {
      method: "POST",
      headers: {
        "Ocp-Apim-Subscription-Key": key,
        "Ocp-Apim-Subscription-Region": region,
        "Content-Type": "application/json"
      },
      body: JSON.stringify([{ text: text }])
    });

    const data = await response.json();

    let outputDiv = document.getElementById("output");
    outputDiv.innerHTML = "";

    data[0].translations.forEach(t => {
      const div = document.createElement("div");
      div.className = "result";
      div.innerHTML = `<strong>${t.to}:</strong> ${t.text}`;
      outputDiv.appendChild(div);
    });

  } catch (error) {
    alert("Error: " + error.message);
  }
}
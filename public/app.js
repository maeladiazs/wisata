const rupiah = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n);

async function loadDestinations() {
  const container = document.getElementById("destinations");
  try {
    const res = await fetch("/api/destinations");
    if (!res.ok) throw new Error("Gagal memuat data");
    const data = await res.json();

    container.innerHTML = data
      .map(
        (d) => `
        <article class="card">
          <img src="${d.image}" alt="${d.name}" loading="lazy" />
          <div class="card-body">
            <h3>${d.name}</h3>
            <div class="location">${d.location}</div>
            <p>${d.description}</p>
            <span class="price">${rupiah(d.price)}</span>
          </div>
        </article>`
      )
      .join("");
  } catch (err) {
    container.innerHTML = `<p class="loading">Terjadi kesalahan: ${err.message}</p>`;
  }
}

loadDestinations();

window.addEventListener('pageshow', function(event) {
  if (event.persisted) {
    window.location.reload();
  }
});

document.addEventListener("DOMContentLoaded", runFeaturedLogic);

function runFeaturedLogic() {

  const urlParams = new URLSearchParams(window.location.search);

  const hasSorting = urlParams.has('sort_by');

  const hasFiltering =
    urlParams.toString().includes('filter') ||
    urlParams.toString().includes('constraint');

  if (hasSorting || hasFiltering) {
    return;
  }

  const products = Array.from(
    document.querySelectorAll('.product-grid__item')
  );

  if (!products.length) return;

  const featuredProducts = [];

  const seenIds = new Set();

  products.forEach(product => {

    const id = product.dataset.productId;

    if (seenIds.has(id)) {
      product.remove();
      return;
    }

    seenIds.add(id);

    const isFeatured =
      product.dataset.featured === 'true';

    if (isFeatured) {
      featuredProducts.push(product);
    }

  });

  featuredProducts.reverse().forEach(product => {
    product.parentNode.prepend(product);
  });

}
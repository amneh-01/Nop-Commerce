using Microsoft.AspNetCore.Mvc;

namespace Nop.Web.Controllers;

public partial class CatalogController
{
    [HttpGet]
    public virtual async Task<IActionResult> ThaqafaShop(int page = 1)
    {
        const int pageSize = 24;
        page = Math.Clamp(page, 1, 1000000);
        var store = await _storeContext.GetCurrentStoreAsync();
        var products = await _productService.SearchProductsAsync(
            pageIndex: page - 1, pageSize: pageSize, storeId: store.Id, visibleIndividuallyOnly: true);
        ViewData["ShopPage"] = page;
        ViewData["ShopPages"] = products.TotalPages;
        var models = await _productModelFactory.PrepareProductOverviewModelsAsync(products);
        return View("ThaqafaShop", models.ToList());
    }
}

import { getProducts } from "@/actions/product.aciton";
import InventoryTable from "@/components/InventoryTable";
import { stackServerApp } from "@/stack";
import { notFound } from "next/navigation";

async function myproducts() {
  const user = await stackServerApp.getUser();

  // Grab admin credentials from environment
  const adminId = process.env.ADMIN_ID;
  const adminEmail = process.env.ADMIN_EMAIL;

  // Check if user matches admin credentials
  const isAdmin =
    user && user.id === adminId && user.primaryEmail === adminEmail;

  if (!isAdmin) {
    return (
      <div className="p-8">
        <h2 className="text-red-600 font-bold mb-4">Access Denied (Admin Only)</h2>
        <div className="mb-2">user.id: {user?.id?.toString() ?? "null"}</div>
        <div className="mb-2">user.primaryEmail: {user?.primaryEmail ?? "null"}</div>
        <div className="mb-2">adminId (.env): {adminId ?? "null"}</div>
        <div className="mb-2">adminEmail (.env): {adminEmail ?? "null"}</div>
        <div className="mb-2 text-gray-600">If these do not match, you will not have admin access.</div>
      </div>
    );
  }

  const products = await getProducts();

  // Add Product Form (basic example)
  // This is a server component, so for a real app, use a client component or API route for form submission
  return (
    <div className="mt-7 max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-10 gap-6">
      <div className="lg:col-span-full">
        <h2 className="text-xl font-bold mb-4">Add New Product</h2>
        <form action="/api/products" method="POST" className="mb-8 p-4 border rounded bg-white">
          <div className="mb-2">
            <label className="block mb-1">Product Name</label>
            <input type="text" name="name" className="border px-2 py-1 w-full" required />
          </div>
          <div className="mb-2">
            <label className="block mb-1">Description</label>
            <textarea name="description" className="border px-2 py-1 w-full" required />
          </div>
          <div className="mb-2">
            <label className="block mb-1">Price</label>
            <input type="number" name="price" className="border px-2 py-1 w-full" required min="0" step="0.01" />
          </div>
          <div className="mb-2">
            <label className="block mb-1">Category</label>
            <input type="text" name="category" className="border px-2 py-1 w-full" required />
          </div>
          <div className="mb-2">
            <label className="block mb-1">User ID</label>
            <input type="text" name="userId" className="border px-2 py-1 w-full" required readOnly value={adminId} />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Add Product</button>
        </form>
        <InventoryTable products={products} />
      </div>
    </div>
  );
}

export default myproducts;

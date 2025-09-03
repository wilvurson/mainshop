import Header from "./header"

const ProductDetailPage = async ({ params }) => {
  const { id } = await params;
  const response = await fetch("https://dummyjson.com/products/" + id);
  const data = await response.json();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="">
        <div className="flex pt-20 gap-x-1 text-sm ml-18 mb-9">
          <div className="text-gray-400">home</div>
          <div className="text-gray-400">/ products</div>
          <div className="font-bold">/ {data.title}</div>
        </div>
        <div className="flex justify-center gap-x-15">
            <div className="bg-stone-100 w-120 h-120 rounded-xl border-1 border-stone">
              <img className="h-full object-cover" src={data.thumbnail} />
            </div>

            <div className="flex flex-col w-120 gap-y-5">
                <div className="text-3xl font-bold">{data.title}</div>
                <div className="text-3xl font-bold">${data.price}</div>
            </div>
          </div>
      </main>
    </div>
  );
};

export default ProductDetailPage;
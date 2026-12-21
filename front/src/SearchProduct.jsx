import { Heading } from "@chakra-ui/react";

export function SearchProduct({ searchProduct, setSearchProduct }) {
  return (
    <div className="search__product">
      <Heading as="h3" className="search__header">
        在庫検索
      </Heading>
      <div className="search__content">
        <label htmlFor="stock-search">食品名：</label>
        <input
          id="stock-search"
          type="text"
          value={searchProduct}
          onChange={(e) => setSearchProduct(e.target.value)}
          placeholder="食品名で検索"
        />
      </div>
    </div>
  );
}

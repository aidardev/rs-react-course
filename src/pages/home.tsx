import { Catalog } from '@/components/catalog/catalog';
import { ProductCard } from '@/components/product-card/product-card';
import { products } from '@/mocks/products';

export function HomePage() {
  return (
    <Catalog count={`(${products.length})`}>
      {products.map((product, index) => (
        <ProductCard
          key={product.id}
          src={product.image}
          title={product.title}
          category={product.category}
          price={String(product.price)}
          size={product.category === 'jewelery' ? 'small' : undefined}
          loading={index < 4 ? 'eager' : 'lazy'}
          alt={product.title}
        />
      ))}
    </Catalog>
  );
}

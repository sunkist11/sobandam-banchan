import React from 'react';
import {Link} from 'react-router-dom';
import {Heart, ShoppingBag} from 'lucide-react';
import {Product, formatPrice} from '../content';
import {useStore} from '../context/StoreContext';
import {SafeImage} from './SafeImage';
import {ProductBadge} from './ProductBadge';

interface ProductCardProps {
  product: Product;
  compact?: boolean;
}

export function ProductCard({product, compact = false}: ProductCardProps) {
  const {addToCart, toggleWishlist, isWishlisted} = useStore();
  const wished = isWishlisted(product.id);

  return (
    <div className="group flex flex-col h-full">
      <div className="relative aspect-square w-full overflow-hidden rounded-[10px] bg-[#F3ECE1] border border-[#E8E1D7]/70">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <SafeImage
            filename={product.image}
            alt={product.name}
            iconSize={compact ? 'sm' : 'md'}
            showLabelOnFallback={!compact}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        {!compact && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
            aria-label={`${product.name} 찜하기`}
            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center transition-colors border border-[#E8E1D7]/60"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                wished ? 'fill-[#A4472B] text-[#A4472B]' : 'text-[#6B625B]'
              }`}
            />
          </button>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product.id, 1);
          }}
          aria-label={`${product.name} 장바구니에 담기`}
          className={`absolute ${
            compact ? 'bottom-2 right-2 w-8 h-8' : 'bottom-3 right-3 w-10 h-10'
          } rounded-full bg-[#2B2622]/65 hover:bg-[#A4472B] text-white flex items-center justify-center transition-colors backdrop-blur-[2px]`}
        >
          <ShoppingBag className={compact ? 'w-3.5 h-3.5' : 'w-[18px] h-[18px]'} />
        </button>
      </div>

      <Link to={`/product/${product.id}`} className="flex flex-col flex-1 pt-2.5">
        {!compact && product.badges.length > 0 && (
          <div className="flex flex-wrap items-center gap-1 mb-1.5">
            {product.badges.map((badge) => (
              <ProductBadge key={badge} type={badge} />
            ))}
          </div>
        )}
        <h3
          className={`font-bold text-[#2B2622] group-hover:text-[#A4472B] transition-colors leading-snug line-clamp-1 ${
            compact ? 'text-[13px]' : 'text-[15px]'
          }`}
        >
          {product.name}
        </h3>
        {!compact && (
          <p className="text-[13px] text-[#6B625B] mt-0.5 line-clamp-1">
            {product.description}
          </p>
        )}
        <p
          className={`font-bold text-[#2B2622] tabular-nums ${
            compact ? 'text-[13px] mt-1' : 'text-[16px] mt-2'
          }`}
        >
          {formatPrice(product.price)}
        </p>
      </Link>
    </div>
  );
}

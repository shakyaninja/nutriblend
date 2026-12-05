
import { useState } from 'react'
import type { GetStaticProps } from 'next'
import Link from 'next/link'
import { Footer } from '@/components/ui/Footer'
import StickyBar from '@/components/ui/Stickybar'
import { getAllProducts, type Product } from '@/lib/shopify'

interface ProductsPageProps {
	products: Product[]
}

function getProductCategory(product: Product) {
	return product.metafields?.find((field) => field?.namespace === 'nutriblend' && field.key === 'category')?.value?.trim().toLowerCase()
}

function ProductSummary({ product }: { product: Product }) {
	const image = product.images.edges[0]?.node

	return (
		<Link href={`/product/${product.handle}/`} className="group block">
			<article className="h-full overflow-hidden rounded-[1.5rem] border border-stone-900/10 bg-white/60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:bg-white">
				<div className="aspect-[4/3] overflow-hidden bg-stone-100">
					{image ? <img src={image.url} alt={image.altText || product.title} className="h-full w-full object-contain p-8 transition-transform duration-500 group-hover:scale-105" /> : <div className="flex h-full items-center justify-center text-xs uppercase tracking-[0.2em] text-stone-400">Product image coming soon</div>}
				</div>
				<div className="p-5 sm:p-6">
					<h3 className="text-xl font-bold tracking-tight text-stone-950 group-hover:text-emerald-800">{product.title}</h3>
					<p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600">{product.description}</p>
					<span className="mt-5 inline-block text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-800">View full details</span>
				</div>
			</article>
		</Link>
	)
}

function ProductSection({ eyebrow, title, products }: { eyebrow: string; title: string; products: Product[] }) {
	if (products.length === 0) return null

	return (
		<section className="border-y border-stone-900/10 px-6 py-12 sm:px-10 sm:py-16">
			<div className="mx-auto max-w-7xl">
				<div className="mb-8 max-w-2xl">
					<p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">{eyebrow}</p>
					<h2 className="mt-3 text-3xl font-bold uppercase tracking-tight sm:text-5xl">{title}</h2>
				</div>
				<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
					{products.map((product) => <ProductSummary key={product.id} product={product} />)}
				</div>
			</div>
		</section>
	)
}

export default function ProductsPage({ products }: ProductsPageProps) {
	const [searchTerm, setSearchTerm] = useState('')
	const normalizedSearch = searchTerm.trim().toLowerCase()
	const visibleProducts = products.filter((product) => {
		if (!normalizedSearch) return true
		return `${product.title} ${product.description}`.toLowerCase().includes(normalizedSearch)
	})
	const launchProducts = visibleProducts.filter((product) => getProductCategory(product) === 'multivitamins supplements').slice(0, 3)
	const herbalProducts = visibleProducts.filter((product) => getProductCategory(product) === 'herbal supplements').slice(0, 2)

	return (
		<>
			<main className="min-h-screen bg-[#f2eee5] text-stone-950">
				<StickyBar isHome={false} variant="light" />
				<section className="px-6 pb-12 pt-12 sm:px-10 sm:pb-16 sm:pt-20">
					<div className="mx-auto max-w-7xl">
						<p className="text-xs font-bold uppercase tracking-[0.3em] text-emerald-800">The NutriBlend collection</p>
						<h1 className="mt-4 max-w-4xl text-[clamp(2.75rem,6vw,5.5rem)] font-bold uppercase leading-[0.88] tracking-[-0.03em]">Find your daily ritual.</h1>
						<p className="mt-5 max-w-xl text-base leading-relaxed text-stone-600">Thoughtfully selected nutritional and herbal products, made to bring more intention to the way you feel every day.</p>
						<label id="product-search" className="mt-8 flex max-w-md items-center gap-3 border-b border-stone-900/25 pb-3 text-sm text-stone-500">
							<span className="sr-only">Search products</span>
							<input type="search" value={searchTerm} onChange={(event) => setSearchTerm(event.target.value)} placeholder="Search products" className="w-full bg-transparent outline-none placeholder:text-stone-400" />
						</label>
					</div>
				</section>
				<ProductSection eyebrow="Multivitamins" title="Multivitamins, minerals & supplements" products={launchProducts} />
				<ProductSection eyebrow="Himalayan wellness" title="Herbal products" products={herbalProducts} />
				{normalizedSearch && launchProducts.length === 0 && herbalProducts.length === 0 && <p className="px-6 py-16 text-center text-sm text-stone-500 sm:px-10">No products found. Try another search.</p>}
			</main>
			<Footer />
		</>
	)
}

export const getStaticProps: GetStaticProps<ProductsPageProps> = async () => {
	try {
		return { props: { products: await getAllProducts() } }
	} catch (error) {
		console.error('Unable to load Shopify products:', error)
		return { props: { products: [] } }
	}
}

import { client } from './client'
import type { Product, Category, BlogPost, Testimonial, SiteSettings } from '@/types'

// Products
export async function getAllProducts(): Promise<Product[]> {
    return client.fetch(`*[_type == "product" && isAvailable == true] | order(name asc) {
    _id, name, slug, subCategory, images, material, isFeatured, isAvailable, tags,
    category->{_id, name, slug}
  }`)
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
    return client.fetch(`*[_type == "product" && slug.current == $slug][0] {
    _id, name, slug, subCategory, images, description, material,
    availableColors, availableSizes, careInstructions, isFeatured, isAvailable, tags,
    category->{_id, name, slug}
  }`, { slug })
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
    return client.fetch(`*[_type == "product" && isAvailable == true && category->slug.current == $categorySlug] | order(name asc) {
    _id, name, slug, subCategory, images, material, isFeatured, isAvailable, tags,
    category->{_id, name, slug}
  }`, { categorySlug })
}

export async function getFeaturedProducts(): Promise<Product[]> {
    return client.fetch(`*[_type == "product" && isFeatured == true && isAvailable == true][0...8] | order(name asc) {
    _id, name, slug, subCategory, images, material, isFeatured, isAvailable, tags,
    category->{_id, name, slug}
  }`)
}

// Categories
export async function getCategories(): Promise<Category[]> {
    return client.fetch(`*[_type == "category"] | order(displayOrder asc) {
    _id, name, slug, description, heroImage, displayOrder
  }`)
}

// Blog
export async function getAllBlogPosts(): Promise<BlogPost[]> {
    return client.fetch(`*[_type == "blogPost"] | order(publishedAt desc) {
    _id, title, slug, author, publishedAt, mainImage, excerpt, tags
  }`)
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    return client.fetch(`*[_type == "blogPost" && slug.current == $slug][0] {
    _id, title, slug, author, publishedAt, mainImage, excerpt, body, tags
  }`, { slug })
}

// Testimonials
export async function getTestimonials(): Promise<Testimonial[]> {
    return client.fetch(`*[_type == "testimonial"] | order(_createdAt desc) {
    _id, customerName, location, rating, message, productPurchased, avatar
  }`)
}

// Site Settings
export async function getSiteSettings(): Promise<SiteSettings | null> {
    return client.fetch(`*[_type == "siteSettings"][0] {
    whatsappNumber, phone, email, address, googleMapsEmbedUrl,
    socialLinks, metaTitle, metaDescription
  }`)
}

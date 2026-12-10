import MediaImage from "@/src/components/common/MediaImage";
import Link from "next/link";
import type { BlogPost} from "@/src/types";

export default  function BlogCard({blog,index}:{blog:BlogPost;index:number}){
    return (
        <Link href={`/blogs/${blog.slug}`} className="group flex h-full flex-col">
          <div className="relative aspect-4/3 overflow-hidden bg-catalogue">
            {blog.image && (
              // Inner padding so the product sits on the catalogue backdrop, never touching the edges.
              <div className="absolute inset-5">
                <MediaImage
                  src={blog.image.src}
                  alt={blog.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-contain transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            )}
          </div>
          <p className="type-overline mt-5 text-gray">
           Article {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="type-h4 uppercase tracking-[0.04em]! mt-3 transition-opacity group-hover:opacity-70">
            {blog.title}
          </h3>
          {blog.excerpt && <p className="type-body-sm mt-3 text-gray">{blog.excerpt}</p>}
        </Link>
      );

}
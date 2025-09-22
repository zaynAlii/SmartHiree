import Link from "next/link"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"
const SingleComponent=({name,Icon , reflink , varient}:{name:string ,reflink:string ,  Icon:any , varient:string})=>{

    const pathname = usePathname();
    
    return(
        <Link href={reflink}>
        <Button variant="ghost" className="w-full justify-start flex space-x-4">
            <Icon size={25} />
            <div>  Feed</div>
        </Button>
    </Link>
    )
}
export default SingleComponent
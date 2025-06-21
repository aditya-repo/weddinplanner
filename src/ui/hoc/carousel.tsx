import { ICompType, IPhotographerData, IVenueData } from "@/app/vendors/page"
import Carousel from "../reusable/carousel"

const componentWrapper = <P extends object>(WrappedComponent: React.ComponentType<P>)=>{
    return (props: P & {componentInfo: ICompType}) => {
        const {componentInfo, ...restProps} = props
        return (
        <div className="px-4 mb-8">
        <h4 className="text-lg  text-main-dark font-semibold">{componentInfo.title}</h4>
        <Carousel desktop={componentInfo.carousel.desktop} mobile={componentInfo.carousel.mobile} initialSize={componentInfo.carousel.initialSize} >
            <WrappedComponent {...(restProps as P)} />
        </Carousel>
      </div>
        )
    }
}

export default componentWrapper
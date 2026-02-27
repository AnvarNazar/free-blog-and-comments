import WriterController from './WriterController'
import ImageController from './ImageController'
import BlogController from './BlogController'

const Writer = {
    WriterController: Object.assign(WriterController, WriterController),
    ImageController: Object.assign(ImageController, ImageController),
    BlogController: Object.assign(BlogController, BlogController),
}

export default Writer
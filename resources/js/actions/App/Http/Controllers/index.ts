import Blog from './Blog'
import Writer from './Writer'

const Controllers = {
    Blog: Object.assign(Blog, Blog),
    Writer: Object.assign(Writer, Writer),
}

export default Controllers
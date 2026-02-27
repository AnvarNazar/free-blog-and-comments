import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import image from './image'
import blog from './blog'
/**
* @see \App\Http\Controllers\Writer\WriterController::index
* @see app/Http/Controllers/Writer/WriterController.php:10
* @route '/writer'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/writer',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Writer\WriterController::index
* @see app/Http/Controllers/Writer/WriterController.php:10
* @route '/writer'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Writer\WriterController::index
* @see app/Http/Controllers/Writer/WriterController.php:10
* @route '/writer'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\WriterController::index
* @see app/Http/Controllers/Writer/WriterController.php:10
* @route '/writer'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Writer\WriterController::index
* @see app/Http/Controllers/Writer/WriterController.php:10
* @route '/writer'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\WriterController::index
* @see app/Http/Controllers/Writer/WriterController.php:10
* @route '/writer'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\WriterController::index
* @see app/Http/Controllers/Writer/WriterController.php:10
* @route '/writer'
*/
indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url({
        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
            _method: 'HEAD',
            ...(options?.query ?? options?.mergeQuery ?? {}),
        }
    }),
    method: 'get',
})

index.form = indexForm

const writer = {
    index: Object.assign(index, index),
    image: Object.assign(image, image),
    blog: Object.assign(blog, blog),
}

export default writer
import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Writer\BlogController::index
* @see app/Http/Controllers/Writer/BlogController.php:10
* @route '/writer/blog'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/writer/blog',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Writer\BlogController::index
* @see app/Http/Controllers/Writer/BlogController.php:10
* @route '/writer/blog'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Writer\BlogController::index
* @see app/Http/Controllers/Writer/BlogController.php:10
* @route '/writer/blog'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\BlogController::index
* @see app/Http/Controllers/Writer/BlogController.php:10
* @route '/writer/blog'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Writer\BlogController::index
* @see app/Http/Controllers/Writer/BlogController.php:10
* @route '/writer/blog'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\BlogController::index
* @see app/Http/Controllers/Writer/BlogController.php:10
* @route '/writer/blog'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\BlogController::index
* @see app/Http/Controllers/Writer/BlogController.php:10
* @route '/writer/blog'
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

const blog = {
    index: Object.assign(index, index),
}

export default blog
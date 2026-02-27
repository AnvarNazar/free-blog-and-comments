import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Writer\ImageController::index
* @see app/Http/Controllers/Writer/ImageController.php:11
* @route '/writer/image'
*/
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/writer/image',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Writer\ImageController::index
* @see app/Http/Controllers/Writer/ImageController.php:11
* @route '/writer/image'
*/
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Writer\ImageController::index
* @see app/Http/Controllers/Writer/ImageController.php:11
* @route '/writer/image'
*/
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\ImageController::index
* @see app/Http/Controllers/Writer/ImageController.php:11
* @route '/writer/image'
*/
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

/**
* @see \App\Http\Controllers\Writer\ImageController::index
* @see app/Http/Controllers/Writer/ImageController.php:11
* @route '/writer/image'
*/
const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\ImageController::index
* @see app/Http/Controllers/Writer/ImageController.php:11
* @route '/writer/image'
*/
indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
    action: index.url(options),
    method: 'get',
})

/**
* @see \App\Http\Controllers\Writer\ImageController::index
* @see app/Http/Controllers/Writer/ImageController.php:11
* @route '/writer/image'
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

const image = {
    index: Object.assign(index, index),
}

export default image
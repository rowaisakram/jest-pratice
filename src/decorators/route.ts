import { Express, RequestHandler } from "express";
import { RouteHandler } from "../library/routes";

export function Route(
  method: keyof Express,
  path: string = "",
  ...middlewear: RequestHandler[]
) {
  return (target: any, key: string, descriptor: PropertyDescriptor) => {
    const routePath = path;
    const routeHandlers: RouteHandler =
      Reflect.getMetadata("routeHandlers", target) || new Map();
    if (!routeHandlers.has(method)) {
      routeHandlers.set(method, new Map());
    }
    routeHandlers
      .get(method)
      ?.set(routePath, [...middlewear, descriptor.value]);

    Reflect.defineMetadata("routeHandlers", routeHandlers, target);
  };
}

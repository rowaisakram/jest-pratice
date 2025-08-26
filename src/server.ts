import http from "http";
import express from "express";
import logging from "./config/logging";
import { loggingHandler } from "./middlewear/loggingHandler";
import { corsHandler } from "./middlewear/corsHandler";
import { routeNotFound } from "./middlewear/routeNotFound";
import { SERVER, SERVER_HOST, SERVER_PORT } from "./config/config";

export const application = express();
export let httpServer: ReturnType<typeof http.createServer>;

export const Main = () => {
  logging.info("-------------------");
  logging.info("Initializing API");
  logging.info("--------------------");
  application.use(express.urlencoded({ extended: true }));
  application.use(express.json());

  logging.info("-------------------");
  logging.info("Logging & Configuration");
  logging.info("-------------------");
  application.use(loggingHandler);
  application.use(corsHandler);

  logging.info("-------------------");
  logging.info("Controller Routing");
  logging.info("-------------------");
  application.get("/main/healthCheck", (req, res, next) => {
    return res.status(200).json({ message: "Server is running" });
  });

  logging.info("-------------------");
  logging.info("Route Not Found");
  logging.info("-------------------");
  application.use(routeNotFound);

  logging.info("-------------------");
  logging.info("Start Server");
  logging.info("-------------------");
  httpServer = http.createServer(application);
  httpServer.listen(SERVER.SERVER_PORT, () => {
    logging.info("---------Server Started: " + SERVER_HOST + ":" + SERVER_PORT);
  });
};

export const Shutdown = (callback: any) =>
  httpServer && httpServer.close(callback);
Main();

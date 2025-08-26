import { Request, Response, NextFunction } from "express";
import { Controller } from "../decorators/controller";
import { Route } from "../decorators/route";
import logging from "../config/logging";
import Joi from "../../node_modules/joi/lib/index";
import { Validate } from "../decorators/validate";

const postHealthCheckValidation = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email(),
});

@Controller()
class MainController {
  @Route("get", "/healthCheck")
  getHealthCheck(req: Request, res: Response, next: NextFunction) {
    logging.info("Healthcheck called successfully!");
    return res.status(200).json({ hello: "world!" });
  }
  @Route("post", "/healthCheck")
  @Validate(postHealthCheckValidation)
  postHealthCheck(req: Request, res: Response, next: NextFunction) {
    logging.info("HealthCheck called successfully!");
    return res.status(200).json({ ...req.body });
  }
}

export default MainController;

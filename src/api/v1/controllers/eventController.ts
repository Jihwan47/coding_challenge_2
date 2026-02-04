import { Request, Response } from "express";
import { HTTP_STATUS } from "../../../constants/httpConstants";
import * as eventService from "../services/eventService";

//create
export const createEvent = (req: Request, res: Response): void => {
    const{id, name, date, capactiy, registrationCount} = req.body;

    try{
        if(!id || !name || !date || !capactiy || !registrationCount){
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Event information is required",
            });
        } 

        const newEvent = eventService.createEvent(id, name, date, capactiy, registrationCount);

        res.status(HTTP_STATUS.CREATED).json({
            message: "Event created successfully",
            data: newEvent
        });

    } catch (error: unknown) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Failed to create item",
        });
    }
};

//retrieve
export const retrieveEvent = (req: Request, res: Response): void => {
    try{
        const events = eventService.readEvent();
        res.status(HTTP_STATUS.OK).json({
            message: "All events retrieved successfully",
            data: events
        });
    } catch (error: unknown) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Failed to retrieve event",
        });
    }
};

//retrieve
export const retrieveEventById = (req: Request, res: Response): void => {
    try{
        //extract
        const idParam = req.params.id;

        //convert it into number
        const id = Number(idParam)

        const events = eventService.readEventById(id);
        res.status(HTTP_STATUS.OK).json({
            message: "Specific events retrieved successfully",
            data: events
        });
    } catch (error: unknown) {
        res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
            message: "Failed to retrieve event",
        });
    }
};

export const popularityScore = (req: Request, res: Response): void => {
        try{

        const id = Number(req.params.id);

        if(isNaN(id)){
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Event not found",
            });
        }
        
        const popularityData = eventService.calculatePopularityScore(id);

        res.status(HTTP_STATUS.OK).json({
            message: "Event created deleted",
            data: popularityData
        });

        } catch (error: unknown) {
            res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                message: "Failed to delete item",
            });
        }
};


export const deleteEvent = (req: Request, res: Response): void => {
        //extract
        const idParam = req.params.id;

        //convert it into number
        const id = Number(idParam)

        try{
        if(isNaN(id)){
            res.status(HTTP_STATUS.BAD_REQUEST).json({
                message: "Event not found",
            });
        }
        eventService.deleteEvent(id);

        res.status(HTTP_STATUS.OK).json({
            message: "Event created deleted",
        });

        } catch (error: unknown) {
            res.status(HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
                message: "Failed to delete item",
            });
        }
};
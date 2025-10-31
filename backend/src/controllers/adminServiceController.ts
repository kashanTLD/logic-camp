import { Request, Response } from 'express';
import ProjectService from '../models/ProjectService';
import Service from '../models/Service';
import ActivityLog from '../models/ActivityLog';

interface AuthRequest extends Request {
  user?: any;
}

export const getProjectServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { projectId } = req.params;
    
    // Get services for a specific project through junction table
    const mappings = await ProjectService.find({ project_id: projectId })
      .populate('service_id')
      .sort({ created_at: -1 });

    const services = mappings.map(mapping => mapping.service_id);

    res.json({
      success: true,
      data: { services }
    });
  } catch (error: any) {
    console.error('POST /admin/services error', { message: error?.message, stack: error?.stack });
    res.status(400).json({ success: false, message: error.message });
  }
};

export const createProjectService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    console.log('POST /admin/services', { user: req.user?._id, role: req.user?.role, body: req.body });
    const { service_name, service_description } = req.body;

    // Create or find service in central catalog
    let service = await (Service as any).findByName(service_name); // active only

    if (!service) {
      // Check if an inactive service with same name exists
      const existingAny = await (Service as any).findOne({ name: new RegExp(`^${service_name}$`, 'i') });
      if (existingAny) {
        existingAny.is_active = true;
        if (service_description) existingAny.description = service_description;
        await existingAny.save();
        service = existingAny;
      } else {
        service = new Service({
          name: service_name,
          description: service_description || `${service_name} service`,
          is_active: true
        });
        await service.save();
      }
    }

    await (ActivityLog as any).createLog(
      req.user._id,
      service._id,
      'project_services',
      'create',
      null,
      service.toJSON()
    );

    res.status(201).json({
      success: true,
      message: 'Service created successfully in catalog',
      data: { service }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateProjectService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const oldService = await ProjectService.findById(req.params.id);
    if (!oldService) {
      res.status(404).json({ success: false, message: 'Project service not found' });
      return;
    }

    const service = await ProjectService.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    await (ActivityLog as any).createLog(
      req.user._id,
      service!._id,
      'project_services',
      'update',
      oldService.toJSON(),
      service!.toJSON()
    );

    res.json({
      success: true,
      message: 'Project service updated successfully',
      data: { service }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteProjectService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const service = await ProjectService.findById(req.params.id);
    if (!service) {
      res.status(404).json({ success: false, message: 'Project service not found' });
      return;
    }

    await ProjectService.findByIdAndDelete(req.params.id);

    await (ActivityLog as any).createLog(
      req.user._id,
      service._id,
      'project_services',
      'delete',
      service.toJSON(),
      null
    );

    res.json({
      success: true,
      message: 'Project service deleted successfully'
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getAllServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    console.log('GET /admin/services', { user: req.user?._id, role: req.user?.role });
    const includeInactive = String((req.query?.includeInactive ?? '')).toLowerCase() === 'true';
    const services = includeInactive
      ? await (Service as any).find({}).sort({ name: 1 })
      : await (Service as any).findActive();

    res.json({
      success: true,
      data: services
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const getServiceStats = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Get all active services from the catalog (for backward compatibility)
    const services = await (ProjectService as any).findActive();

    res.json({
      success: true,
      data: services.map((service: any) => ({
        service_name: service.service_name,
        service_description: service.service_description
      }))
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const searchServices = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name } = req.query;
    
    if (!name) {
      res.status(400).json({ success: false, message: 'Service name is required' });
      return;
    }

    const services = await (Service as any).searchServices(name as string);

    res.json({
      success: true,
      data: { services }
    });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateCatalogService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { serviceId } = req.params as any;
    const update: any = {};
    if (typeof req.body?.name === 'string') update.name = req.body.name;
    if (typeof req.body?.description === 'string') update.description = req.body.description;

    const before = await (Service as any).findById(serviceId);
    if (!before) {
      res.status(404).json({ success: false, message: 'Service not found' });
      return;
    }

    const after = await (Service as any).findByIdAndUpdate(serviceId, update, { new: true, runValidators: true });

    await (ActivityLog as any).createLog(
      req.user?._id,
      serviceId,
      'project_services',
      'update',
      before.toJSON(),
      after?.toJSON()
    );

    res.json({ success: true, message: 'Service updated successfully', data: { service: after } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const toggleCatalogServiceActive = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { serviceId } = req.params as any;
    const { is_active } = req.body as any;
    if (typeof is_active !== 'boolean') {
      res.status(400).json({ success: false, message: 'is_active must be boolean' });
      return;
    }

    const service = await (Service as any).findById(serviceId);
    if (!service) {
      res.status(404).json({ success: false, message: 'Service not found' });
      return;
    }

    const before = service.toJSON();
    service.is_active = is_active;
    await service.save();

    await (ActivityLog as any).createLog(
      req.user?._id,
      serviceId,
      'project_services',
      'update',
      before,
      service.toJSON()
    );

    res.json({ success: true, message: `Service ${is_active ? 'activated' : 'deactivated'} successfully`, data: { service } });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteCatalogService = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { serviceId } = req.params as any;
    const service = await (Service as any).findById(serviceId);
    if (!service) {
      res.status(404).json({ success: false, message: 'Service not found' });
      return;
    }

    const usage = await (ProjectService as any).findOne({ service_id: serviceId });
    if (usage) {
      res.status(400).json({ success: false, message: 'Cannot delete: service is in use by one or more projects' });
      return;
    }

    const before = service.toJSON();
    await (Service as any).deleteOne({ _id: serviceId });

    await (ActivityLog as any).createLog(
      req.user?._id,
      serviceId,
      'project_services',
      'delete',
      before,
      null
    );

    res.json({ success: true, message: 'Service deleted successfully' });
  } catch (error: any) {
    res.status(400).json({ success: false, message: error.message });
  }
};

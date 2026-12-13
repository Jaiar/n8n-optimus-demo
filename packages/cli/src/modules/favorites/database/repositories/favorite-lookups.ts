import type { FolderRepository, SharedWorkflowRepository } from '@n8n/db';
import { In } from '@n8n/typeorm';
import type { DataTableRepository } from '@/modules/data-table/data-table.repository';

export function findFavoriteWorkflowShares(repository: SharedWorkflowRepository, workflowIds: string[], projectIds: string[]) {
  return repository.find({
    select: { workflowId: true },
    where: { workflowId: In(workflowIds), projectId: In(projectIds) },
  });
}

export function findFavoriteDataTables(repository: DataTableRepository, dataTableIds: string[]) {
  return repository.find({ where: { id: In(dataTableIds) } });
}

export function findFavoriteFolders(repository: FolderRepository, folderIds: string[]) {
  return repository.find({
    where: { id: In(folderIds) },
    relations: { homeProject: true },
  });
}

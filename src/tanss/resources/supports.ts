import type { Client } from '../../generated/client/types.gen'
import { putApiV1SupportsList } from '../../generated/sdk.gen'
import type {
	PutApiV1SupportsListData,
	PutApiV1SupportsListResponse,
} from '../../generated/types.gen'
import { ensureData } from '../../shared/errors'

export type SupportsListBody = PutApiV1SupportsListData['body']

/**
 * Supports / appointments (`/api/v1/supports`): service entries booked on
 * tickets.
 */
export function createSupportsResource(client: Client) {
	return {
		/**
		 * List supports matching the given filter configuration (timeframe,
		 * companies, employees, ...). `meta.linkedEntities` resolves the
		 * referenced ids and `meta.listProperties.supports` carries per-entry
		 * extras such as durations and edit/delete permissions.
		 */
		async list(body: SupportsListBody = {}): Promise<PutApiV1SupportsListResponse> {
			return ensureData(await putApiV1SupportsList({ body, client }), 'tanss.supports.list')
		},
	}
}

export type SupportsResource = ReturnType<typeof createSupportsResource>

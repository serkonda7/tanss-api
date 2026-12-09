import type { Client } from '../../generated/client/types.gen'
import { getApiV1Manufacturers } from '../../generated/sdk.gen'
import type { GetApiV1ManufacturersResponse } from '../../generated/types.gen'
import { ensureData } from '../../shared/errors'

/**
 * Manufacturers (`/api/v1/manufacturers`): master data referenced by
 * devices and components.
 */
export function createManufacturersResource(client: Client) {
	return {
		/**
		 * List all manufacturers.
		 */
		async list(): Promise<GetApiV1ManufacturersResponse> {
			return ensureData(await getApiV1Manufacturers({ client }), 'tanss.manufacturers.list')
		},
	}
}

export type ManufacturersResource = ReturnType<typeof createManufacturersResource>

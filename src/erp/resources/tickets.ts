import type { Client } from '../../generated/client/types.gen'
import {
	getApiErpV1TicketsStatus,
	getApiErpV1TicketsTypes,
	postApiErpV1Tickets,
	postApiErpV1TicketsTicketIdUpload,
} from '../../generated/sdk.gen'
import type {
	GetApiErpV1TicketsStatusResponse,
	GetApiErpV1TicketsTypesResponse,
	PostApiErpV1TicketsData,
	PostApiErpV1TicketsResponse,
	PostApiErpV1TicketsTicketIdUploadData,
	PostApiErpV1TicketsTicketIdUploadResponse,
} from '../../generated/types.gen'
import { ensureData } from '../../shared/errors'
import {
	type TicketUploadInput,
	type TicketUploadOptions,
	toTicketUploadBody,
} from '../../shared/upload'

export type {
	TicketUploadFile,
	TicketUploadInput,
	TicketUploadOptions,
} from '../../shared/upload'

export type CreateErpTicketBody = PostApiErpV1TicketsData['body']
export type UploadTicketFileBody = NonNullable<PostApiErpV1TicketsTicketIdUploadData['body']>

/**
 * Tickets as seen by ERP integrations: create tickets, resolve status/type
 * mappings, and upload documents or images into a ticket.
 */
export function createTicketsResource(client: Client) {
	return {
		/**
		 * Create a new ticket in the database.
		 */
		async create(body: CreateErpTicketBody): Promise<PostApiErpV1TicketsResponse> {
			return ensureData(await postApiErpV1Tickets({ body, client }), 'erp.tickets.create')
		},
		/**
		 * List all ticket states configured in TANSS (for status mapping).
		 */
		async statuses(): Promise<GetApiErpV1TicketsStatusResponse> {
			return ensureData(await getApiErpV1TicketsStatus({ client }), 'erp.tickets.statuses')
		},
		/**
		 * List all active ticket types configured in TANSS.
		 */
		async types(): Promise<GetApiErpV1TicketsTypesResponse> {
			return ensureData(await getApiErpV1TicketsTypes({ client }), 'erp.tickets.types')
		},
		/**
		 * Upload one or more documents or images into the given ticket.
		 *
		 * Accepts plain `Blob`/`File`s, `{ file, description }` entries, or a
		 * raw `{ files, descriptions?, internal? }` body. With several files,
		 * one `descriptions` part per file is sent (empty where none is given)
		 * since TANSS answers `400` otherwise.
		 *
		 * ```ts
		 * await erp.tickets.upload(42, [{ file: pdf, description: 'Invoice' }, screenshot])
		 * ```
		 */
		async upload(
			ticketId: number,
			files: TicketUploadInput | UploadTicketFileBody,
			options: TicketUploadOptions = {},
		): Promise<PostApiErpV1TicketsTicketIdUploadResponse> {
			return ensureData(
				await postApiErpV1TicketsTicketIdUpload({
					path: { ticketId },
					body: toTicketUploadBody(files, options),
					client,
				}),
				'erp.tickets.upload',
			)
		},
	}
}

export type TicketsResource = ReturnType<typeof createTicketsResource>

import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
	IDataObject,
} from 'n8n-workflow';
import { NodeOperationError } from 'n8n-workflow';

const BASE_URL = 'https://cloud-api.yandex.net';

export class YandexDisk implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Yandex Disk',
		name: 'yandexDisk',
		icon: { light: 'file:yandex-disk.svg', dark: 'file:yandex-disk.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Interact with Yandex Disk API',
		defaults: {
			name: 'Yandex Disk',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'yandexDiskApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: 'https://cloud-api.yandex.net',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			// Resource
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'File',
						value: 'file',
					},
					{
						name: 'Folder',
						value: 'folder',
					},
				],
				default: 'file',
			},
			// File Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['file'],
					},
				},
				options: [
					{
						name: 'Copy',
						value: 'copy',
						description: 'Copy a file',
						action: 'Copy a file',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a file',
						action: 'Delete a file',
					},
					{
						name: 'Download',
						value: 'download',
						description: 'Download a file',
						action: 'Download a file',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get file metadata',
						action: 'Get file metadata',
					},
					{
						name: 'Move',
						value: 'move',
						description: 'Move a file',
						action: 'Move a file',
					},
					{
						name: 'Publish',
						value: 'publish',
						description: 'Publish a file (make public)',
						action: 'Publish a file',
					},
					{
						name: 'Unpublish',
						value: 'unpublish',
						description: 'Unpublish a file (make private)',
						action: 'Unpublish a file',
					},
					{
						name: 'Upload',
						value: 'upload',
						description: 'Upload a file',
						action: 'Upload a file',
					},
				],
				default: 'upload',
			},
			// Folder Operations
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: {
					show: {
						resource: ['folder'],
					},
				},
				options: [
					{
						name: 'Create',
						value: 'create',
						description: 'Create a folder',
						action: 'Create a folder',
					},
					{
						name: 'Delete',
						value: 'delete',
						description: 'Delete a folder',
						action: 'Delete a folder',
					},
					{
						name: 'Get',
						value: 'get',
						description: 'Get folder metadata',
						action: 'Get folder metadata',
					},
					{
						name: 'List',
						value: 'list',
						description: 'List folder contents',
						action: 'List folder contents',
					},
				],
				default: 'list',
			},
			// File: Upload
			{
				displayName: 'Binary Property',
				name: 'binaryPropertyName',
				type: 'string',
				default: 'data',
				required: true,
				displayOptions: {
					show: {
						operation: ['upload'],
						resource: ['file'],
					},
				},
				description: 'Name of the binary property which contains the file to upload',
			},
			{
				displayName: 'Path',
				name: 'path',
				type: 'string',
				default: '/',
				required: true,
				displayOptions: {
					show: {
						operation: ['upload'],
						resource: ['file'],
					},
				},
				description: 'The path where to upload the file on Yandex Disk (e.g., /folder/file.txt)',
			},
			{
				displayName: 'Overwrite',
				name: 'overwrite',
				type: 'boolean',
				default: false,
				displayOptions: {
					show: {
						operation: ['upload'],
						resource: ['file'],
					},
				},
				description: 'Whether to overwrite the file if it already exists',
			},
			// File: Download
			{
				displayName: 'Path',
				name: 'path',
				type: 'string',
				default: '/',
				required: true,
				displayOptions: {
					show: {
						operation: ['download'],
						resource: ['file'],
					},
				},
				description: 'The path of the file to download from Yandex Disk',
			},
			{
				displayName: 'Binary Property',
				name: 'binaryPropertyName',
				type: 'string',
				default: 'data',
				displayOptions: {
					show: {
						operation: ['download'],
						resource: ['file'],
					},
				},
				description: 'Name of the binary property to which to write the downloaded file',
			},
			// File: Get, Delete, Publish, Unpublish
			{
				displayName: 'Path',
				name: 'path',
				type: 'string',
				default: '/',
				required: true,
				displayOptions: {
					show: {
						operation: ['get', 'delete', 'publish', 'unpublish'],
						resource: ['file'],
					},
				},
				description: 'The path of the file on Yandex Disk',
			},
			// File: Copy, Move
			{
				displayName: 'From Path',
				name: 'fromPath',
				type: 'string',
				default: '/',
				required: true,
				displayOptions: {
					show: {
						operation: ['copy', 'move'],
						resource: ['file'],
					},
				},
				description: 'The source path of the file',
			},
			{
				displayName: 'To Path',
				name: 'toPath',
				type: 'string',
				default: '/',
				required: true,
				displayOptions: {
					show: {
						operation: ['copy', 'move'],
						resource: ['file'],
					},
				},
				description: 'The destination path of the file',
			},
			{
				displayName: 'Overwrite',
				name: 'overwrite',
				type: 'boolean',
				default: false,
				displayOptions: {
					show: {
						operation: ['copy', 'move'],
						resource: ['file'],
					},
				},
				description: 'Whether to overwrite the file if it already exists at destination',
			},
			// Folder: Create
			{
				displayName: 'Path',
				name: 'path',
				type: 'string',
				default: '/',
				required: true,
				displayOptions: {
					show: {
						operation: ['create'],
						resource: ['folder'],
					},
				},
				description: 'The path of the folder to create (e.g., /myfolder)',
			},
			// Folder: List, Get, Delete
			{
				displayName: 'Path',
				name: 'path',
				type: 'string',
				default: '/',
				required: true,
				displayOptions: {
					show: {
						operation: ['list', 'get', 'delete'],
						resource: ['folder'],
					},
				},
				description: 'The path of the folder',
			},
			// Folder: List - Additional Options
			{
				displayName: 'Additional Fields',
				name: 'additionalFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						resource: ['folder'],
						operation: ['list'],
					},
				},
				options: [
					{
						displayName: 'Limit',
						name: 'limit',
						type: 'number',
						typeOptions: {
							minValue: 1,
						},
						default: 50,
						description: 'Max number of results to return',
					},
					{
						displayName: 'Offset',
						name: 'offset',
						type: 'number',
						default: 0,
						description: 'Number of results to skip',
					},
					{
						displayName: 'Sort',
						name: 'sort',
						type: 'options',
						options: [
							{
								name: 'Created',
								value: 'created',
							},
							{
								name: 'Modified',
								value: 'modified',
							},
							{
								name: 'Name',
								value: 'name',
							},
							{
								name: 'Path',
								value: 'path',
							},
							{
								name: 'Size',
								value: 'size',
							},
						],
						default: 'name',
						description: 'Field to sort by',
					},
				],
			},
			// File: Delete - Permanent Option
			{
				displayName: 'Permanent Delete',
				name: 'permanently',
				type: 'boolean',
				default: false,
				displayOptions: {
					show: {
						operation: ['delete'],
						resource: ['file', 'folder'],
					},
				},
				description: 'Whether to delete permanently (otherwise moved to trash)',
			},
		],
		usableAsTool: true,
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];
		const resource = this.getNodeParameter('resource', 0) as string;
		const operation = this.getNodeParameter('operation', 0) as string;

		for (let i = 0; i < items.length; i++) {
			try {
				if (resource === 'file') {
					// File Operations
					if (operation === 'upload') {
						// Upload file
						const binaryPropertyName = this.getNodeParameter('binaryPropertyName', i) as string;
						const path = this.getNodeParameter('path', i) as string;
						const overwrite = this.getNodeParameter('overwrite', i) as boolean;

						const binaryData = this.helpers.assertBinaryData(i, binaryPropertyName);

						// Step 1: Get upload URL
						const uploadUrlResponse = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'GET',
								baseURL: BASE_URL,
								url: '/v1/disk/resources/upload',
								qs: {
									path,
									overwrite,
								},
							},
						);

						// Step 2: Upload file to the URL
						const uploadUrl = (uploadUrlResponse as IDataObject).href as string;

						if (!uploadUrl) {
							throw new NodeOperationError(
								this.getNode(),
								'Failed to get upload URL from Yandex Disk',
								{ itemIndex: i },
							);
						}

						let fileBuffer: Buffer;
						if (binaryData.id) {
							fileBuffer = await this.helpers.getBinaryDataBuffer(i, binaryPropertyName);
						} else {
							fileBuffer = Buffer.from(binaryData.data, 'base64');
						}

						// Upload file to Yandex Disk URL
						await this.helpers.httpRequest({
							method: 'PUT',
							url: uploadUrl,
							body: fileBuffer,
							headers: {
								'Content-Type': binaryData.mimeType || 'application/octet-stream',
								'Content-Length': fileBuffer.length.toString(),
							},
						});

						// Get file info after upload
						const fileInfo = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'GET',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs: {
									path,
								},
							},
						);

						returnData.push({
							json: fileInfo as IDataObject,
							pairedItem: i,
						});
					} else if (operation === 'download') {
						// Download file
						const path = this.getNodeParameter('path', i) as string;
						const binaryPropertyName = this.getNodeParameter('binaryPropertyName', i) as string;

						// Step 1: Get download URL
						const downloadUrlResponse = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'GET',
								baseURL: BASE_URL,
								url: '/v1/disk/resources/download',
								qs: {
									path,
								},
							},
						);

						const downloadUrl = (downloadUrlResponse as IDataObject).href as string;

						// Step 2: Download file
						const fileBuffer = await this.helpers.httpRequest({
							method: 'GET',
							url: downloadUrl,
							encoding: 'arraybuffer',
						});

						// Get file info for metadata
						const fileInfo = (await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'GET',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs: {
									path,
								},
							},
						)) as IDataObject;

						const fileName = (fileInfo.name as string) || path.split('/').pop() || 'file';
						const mimeType = (fileInfo.mime_type as string) || 'application/octet-stream';

						const binaryData = await this.helpers.prepareBinaryData(
							fileBuffer as Buffer,
							fileName,
							mimeType,
						);

						returnData.push({
							json: fileInfo,
							binary: {
								[binaryPropertyName]: binaryData,
							},
							pairedItem: i,
						});
					} else if (operation === 'get') {
						// Get file metadata
						const path = this.getNodeParameter('path', i) as string;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'GET',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs: {
									path,
								},
							},
						);

						returnData.push({
							json: response as IDataObject,
							pairedItem: i,
						});
					} else if (operation === 'delete') {
						// Delete file
						const path = this.getNodeParameter('path', i) as string;
						const permanently = this.getNodeParameter('permanently', i) as boolean;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'DELETE',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs: {
									path,
									permanently,
								},
							},
						);

						returnData.push({
							json: (response as IDataObject) || { success: true, path },
							pairedItem: i,
						});
					} else if (operation === 'copy') {
						// Copy file
						const fromPath = this.getNodeParameter('fromPath', i) as string;
						const toPath = this.getNodeParameter('toPath', i) as string;
						const overwrite = this.getNodeParameter('overwrite', i) as boolean;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'POST',
								baseURL: BASE_URL,
								url: '/v1/disk/resources/copy',
								qs: {
									from: fromPath,
									path: toPath,
									overwrite,
								},
							},
						);

						returnData.push({
							json: (response as IDataObject) || { success: true, from: fromPath, to: toPath },
							pairedItem: i,
						});
					} else if (operation === 'move') {
						// Move file
						const fromPath = this.getNodeParameter('fromPath', i) as string;
						const toPath = this.getNodeParameter('toPath', i) as string;
						const overwrite = this.getNodeParameter('overwrite', i) as boolean;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'POST',
								baseURL: BASE_URL,
								url: '/v1/disk/resources/move',
								qs: {
									from: fromPath,
									path: toPath,
									overwrite,
								},
							},
						);

						returnData.push({
							json: (response as IDataObject) || { success: true, from: fromPath, to: toPath },
							pairedItem: i,
						});
					} else if (operation === 'publish') {
						// Publish file (make public)
						const path = this.getNodeParameter('path', i) as string;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'PUT',
								baseURL: BASE_URL,
								url: '/v1/disk/resources/publish',
								qs: {
									path,
								},
							},
						);

						returnData.push({
							json: response as IDataObject,
							pairedItem: i,
						});
					} else if (operation === 'unpublish') {
						// Unpublish file (make private)
						const path = this.getNodeParameter('path', i) as string;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'PUT',
								baseURL: BASE_URL,
								url: '/v1/disk/resources/unpublish',
								qs: {
									path,
								},
							},
						);

						returnData.push({
							json: response as IDataObject,
							pairedItem: i,
						});
					}
				} else if (resource === 'folder') {
					// Folder Operations
					if (operation === 'create') {
						// Create folder
						const path = this.getNodeParameter('path', i) as string;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'PUT',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs: {
									path,
								},
							},
						);

						returnData.push({
							json: response as IDataObject,
							pairedItem: i,
						});
					} else if (operation === 'list') {
						// List folder contents
						const path = this.getNodeParameter('path', i) as string;
						const additionalFields = this.getNodeParameter('additionalFields', i) as IDataObject;

						const qs: IDataObject = {
							path,
						};

						if (additionalFields.limit) {
							qs.limit = additionalFields.limit;
						}
						if (additionalFields.offset) {
							qs.offset = additionalFields.offset;
						}
						if (additionalFields.sort) {
							qs.sort = additionalFields.sort;
						}

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'GET',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs,
							},
						);

						const responseData = response as IDataObject;
						const items = ((responseData._embedded as IDataObject)?.items as IDataObject[]) || [];

						for (const item of items) {
							returnData.push({
								json: item,
								pairedItem: i,
							});
						}

						// If no items, return the folder info
						if (items.length === 0) {
							returnData.push({
								json: responseData,
								pairedItem: i,
							});
						}
					} else if (operation === 'get') {
						// Get folder metadata
						const path = this.getNodeParameter('path', i) as string;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'GET',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs: {
									path,
								},
							},
						);

						returnData.push({
							json: response as IDataObject,
							pairedItem: i,
						});
					} else if (operation === 'delete') {
						// Delete folder
						const path = this.getNodeParameter('path', i) as string;
						const permanently = this.getNodeParameter('permanently', i) as boolean;

						const response = await this.helpers.httpRequestWithAuthentication.call(
							this,
							'yandexDiskApi',
							{
								method: 'DELETE',
								baseURL: BASE_URL,
								url: '/v1/disk/resources',
								qs: {
									path,
									permanently,
								},
							},
						);

						returnData.push({
							json: (response as IDataObject) || { success: true, path },
							pairedItem: i,
						});
					}
				}
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: {
							error: error.message,
						},
						pairedItem: i,
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), error as Error, {
					itemIndex: i,
				});
			}
		}

		return [returnData];
	}
}

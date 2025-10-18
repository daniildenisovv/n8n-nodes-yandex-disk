# n8n-nodes-yandex-disk

This is an n8n community node that lets you interact with Yandex Disk in your n8n workflows.

[Yandex Disk](https://disk.yandex.com/) is a cloud storage service provided by Yandex that allows you to store files, photos, and other data in the cloud.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)  
[Operations](#operations)  
[Credentials](#credentials)  
[Compatibility](#compatibility)  
[Usage](#usage)  
[Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

### Manual Installation

1. Go to your n8n installation directory
2. Navigate to the `custom` folder (create it if it doesn't exist)
3. Run: `npm install n8n-nodes-yandex-disk`
4. Restart n8n

## Operations

### File Operations

- **Upload** - Upload a file to Yandex Disk
- **Download** - Download a file from Yandex Disk
- **Get** - Get file metadata
- **Delete** - Delete a file
- **Copy** - Copy a file to another location
- **Move** - Move a file to another location
- **Publish** - Make a file publicly accessible
- **Unpublish** - Make a public file private

### Folder Operations

- **Create** - Create a new folder
- **List** - List folder contents with sorting and pagination
- **Get** - Get folder metadata
- **Delete** - Delete a folder

## Credentials

To use this node, you need to obtain an OAuth token from Yandex:

1. Go to [Yandex OAuth](https://yandex.com/dev/disk/poligon/)
2. Click on "Get OAuth Token"
3. Authorize the application
4. Copy the token
5. In n8n, create new credentials for "Yandex Disk API"
6. Paste your OAuth token

Alternatively, you can register your own application:

1. Visit [Yandex OAuth](https://oauth.yandex.com/)
2. Create a new application
3. Request access to Yandex.Disk REST API
4. Get your OAuth token through the OAuth flow

## Compatibility

- Tested with n8n version 1.0+
- Uses Yandex Disk REST API v1

## Usage

### Example 1: Upload a File

1. Add a node that provides binary data (e.g., HTTP Request, Read Binary File)
2. Add the Yandex Disk node
3. Select Resource: **File**
4. Select Operation: **Upload**
5. Configure:
   - Binary Property: `data` (or your binary property name)
   - Path: `/folder/myfile.txt`
   - Overwrite: `true` (if needed)

### Example 2: List Folder Contents

1. Add the Yandex Disk node
2. Select Resource: **Folder**
3. Select Operation: **List**
4. Configure:
   - Path: `/` (root) or `/folder/subfolder`
   - Additional Fields:
     - Limit: `50`
     - Sort: `modified`

### Example 3: Download and Process Files

1. Add the Yandex Disk node
2. Select Resource: **File**
3. Select Operation: **Download**
4. Configure:
   - Path: `/documents/report.pdf`
   - Binary Property: `data`
5. Connect to other nodes to process the downloaded file

### Example 4: Create Folder and Upload

1. Add the Yandex Disk node (Folder → Create)
   - Path: `/backups/2024-01`
2. Add another Yandex Disk node (File → Upload)
   - Path: `/backups/2024-01/backup.zip`
   - Binary Property: `data`

## Features

- **Full API Coverage**: Supports all major Yandex Disk operations
- **Binary Data Support**: Upload and download files with automatic binary data handling
- **Error Handling**: Graceful error handling with continue-on-fail option
- **Flexible Paths**: Work with any folder structure
- **Public Links**: Generate public links to share files
- **Bulk Operations**: Process multiple items in a single workflow

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Yandex Disk API documentation](https://yandex.com/dev/disk/api/reference/)
- [Yandex OAuth documentation](https://yandex.com/dev/oauth/)

## Version History

### 0.1.0

- Initial release
- Support for file operations (upload, download, get, delete, copy, move, publish, unpublish)
- Support for folder operations (create, list, get, delete)
- OAuth authentication support

## License

[MIT](LICENSE.md)

## Author

archyCuber (denisov.v.daniil@gmail.com)

## Support

If you encounter any issues or have questions, please file an issue on the [GitHub repository](https://github.com/daniildenisovv/n8n-nodes-yandex-disk).

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2024-10-17

### Added

- Initial release of Yandex Disk node
- File operations:
  - Upload files to Yandex Disk with overwrite option
  - Download files from Yandex Disk as binary data
  - Get file metadata and information
  - Delete files (with permanent delete option)
  - Copy files to different locations
  - Move files to different locations
  - Publish files (make publicly accessible)
  - Unpublish files (make private)
- Folder operations:
  - Create folders on Yandex Disk
  - List folder contents with pagination and sorting
  - Get folder metadata
  - Delete folders (with permanent delete option)
- Yandex Disk API credentials with OAuth token authentication
- Full error handling with continue-on-fail support
- Support for binary data upload and download
- Comprehensive documentation and examples

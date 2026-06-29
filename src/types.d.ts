declare namespace API {
  interface CurrentUser {
    name: string;
  }

  interface LoginParams {
    username: string;
    password: string;
  }

  interface BaseResponse<T> {
    code?: number;
    data?: T;
    message?: string;
    msg?: string;
  }

  interface LoginResult extends BaseResponse<string> { }

  interface BaseListResult<T> extends BaseResponse<{
    rows: T[];
    total: number;
  }> { }

  interface ImageResult {
    /**
     * oss 文件上传返回数据结构
     */
    bucket: string;
    contentType: string;
    etag: string;
    objectKey: string;
    originalName: string;
    size: string;
    url: string;
    id: string;
  }

  type OssUploadResult = BaseResponse<ImageResult>;
}

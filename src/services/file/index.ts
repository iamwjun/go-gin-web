import { request } from "@umijs/max";

export async function ossUpload(params: Record<string, any>) {
    const formData = new FormData();
    formData.append('file', params.file);

    return request<API.OssUploadResult>('/datago/oss/upload', {
      method: 'POST',
      data: formData,
    });
  }

export async function reportAssetUpload(params: {
  reportId: string | number;
  file: File;
  folder?: string;
  category?: string;
  isCover?: string;
  sortNo?: number;
}) {
  const { file, folder, category, isCover, sortNo } = params;

  const formData = new FormData();
  formData.append('file', file);

  // 这里先用 any，避免 openapi 类型未生成导致前端编译报错
  return request<any>(`/v1/assets/upload`, {
    method: 'POST',
    params: {
      folder,
      category,
      isCover,
      sortNo,
    },
    data: formData,
  });
}

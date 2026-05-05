import { API } from "./axios";

interface ApiDocument {
  _id: string;
  title: string;
  size: number;
  createdAt: string;
  originalName: string;
  path: string;
  fileUrl: string;
}

const getFileUrl = (path: string) => {
  const baseUrl = API.defaults.baseURL || "";
  const rootUrl = baseUrl.replace(/\/api\/v1\/?$/, "");
  if (path.startsWith("http") || path.startsWith("/")) {
    return path.startsWith("http") ? path : `${rootUrl}${path}`;
  }
  return `${rootUrl}/${path}`;
};

export const uploadDocument = async (title: string, file: File) => {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("file", file);

  const response = await API.post("/documents", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return {
    ...response.data,
    fileUrl: getFileUrl(response.data.path),
  };
};

export const fetchDocuments = async (): Promise<ApiDocument[]> => {
  const response = await API.get("/documents");
  return response.data.map((item: ApiDocument) => ({
    ...item,
    fileUrl: getFileUrl(item.path),
  }));
};

import { useCallback, useEffect, useRef, useState } from 'react';

// Tải một trang danh sách `{ items, total }` theo `params`. Tự tải lại khi
// params đổi và bỏ qua kết quả của request cũ về muộn.
const useAdminList = (fetcher, params) => {
  const [state, setState] = useState({
    items: [],
    total: 0,
    loading: true,
    error: null,
  });
  const requestRef = useRef(0);
  const paramsKey = JSON.stringify(params);

  const load = useCallback(async () => {
    requestRef.current += 1;
    const requestId = requestRef.current;
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const { result } = await fetcher(JSON.parse(paramsKey));
      if (requestId !== requestRef.current) return;
      const data = result || {};
      setState({
        items: data.items || [],
        total: data.total || 0,
        loading: false,
        error: null,
      });
    } catch (error) {
      if (requestId !== requestRef.current) return;
      setState({ items: [], total: 0, loading: false, error });
    }
  }, [fetcher, paramsKey]);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(
    () => () => {
      requestRef.current = -1;
    },
    [],
  );

  return { ...state, reload: load };
};

export default useAdminList;

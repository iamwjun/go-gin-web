import { ProFormItem, type ProFormItemProps } from '@ant-design/pro-components';
import { Button, Drawer, Table, Input, Space } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { useState, useEffect } from 'react';
import type { ColumnsType, TableRowSelection } from 'antd/es/table/interface';

interface ProTableSelectProps extends Omit<ProFormItemProps, 'children'> {
  /** 表格列定义 */
  columns: ColumnsType<any>;
  /** 数据请求函数 */
  request:  (params: Record<string, any>) => Promise<{
    data: {
      rows: any[];
      total: string;
    };
    msg: string;
    code: number;
  }>;
  /** 请求参数 */
  params?: Record<string, any>;
  /** 是否支持多选，默认为 false（单选） */
  multiple?: boolean;
  /** 表格行 key 字段名，默认为 'id' */
  rowKey?: string;
  /** 显示字段名，用于在输入框中显示选中项，默认为 'name' */
  displayField?: string;
  /** 值字段名，用于表单值，默认为 'id' */
  valueField?: string;
  /** Drawer 标题 */
  drawerTitle?: string;
  /** Drawer 宽度 */
  drawerWidth?: number | string;
  /** 占位符 */
  placeholder?: string;
  /** 是否禁用 */
  disabled?: boolean;
  /** 表单值（由 ProFormItem 自动传入） */
  value?: any;
  /** 值变化回调（由 ProFormItem 自动传入） */
  onChange?: (value: any) => void;
}

const ProTableSelectInner: React.FC<ProTableSelectProps> = ({
  columns,
  request,
  params = {},
  multiple = false,
  rowKey = 'id',
  displayField = 'name',
  valueField = 'id',
  drawerTitle = '选择数据',
  drawerWidth = 800,
  placeholder = '请选择',
  disabled = false,
  value,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const [selectedRows, setSelectedRows] = useState<any[]>([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);
  const [initialSelectedKeys, setInitialSelectedKeys] = useState<React.Key[]>([]); // 打开 Drawer 时的初始选中状态
  const [tableData, setTableData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [searchText, setSearchText] = useState('');

  // 当表单值变化时，更新选中状态（用于外部表单值变化的情况）
  useEffect(() => {
    if (value !== undefined && value !== null) {
      if (multiple) {
        const keys = Array.isArray(value) ? value : [];
        setSelectedRowKeys(keys);
      } else {
        setSelectedRowKeys(value ? [value] : []);
      }
    } else {
      setSelectedRowKeys([]);
      setSelectedRows([]);
    }
  }, [value, multiple]);

  // 加载表格数据
  const loadTableData = async (page = 1, pageSize = 10) => {
    setLoading(true);
    try {
      const result = await request({
        current: page,
        pageSize,
        ...params,
        ...(searchText && { keyword: searchText }),
      });
      if (result.code === 200) {
        setTableData(result.data.rows || []);
        setPagination({
          current: page,
          pageSize,
          total: parseInt(result.data.total) || 0,
        });
      }
    } catch (error) {
      console.error('加载表格数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 打开 Drawer 时加载数据并初始化选中状态
  useEffect(() => {
    if (open) {
      // 保存打开时的初始选中状态
      let initialKeys: React.Key[] = [];
      if (value !== undefined && value !== null) {
        if (multiple) {
          initialKeys = Array.isArray(value) ? value : [];
        } else {
          initialKeys = value ? [value] : [];
        }
      }
      setInitialSelectedKeys(initialKeys);
      setSelectedRowKeys(initialKeys);
      loadTableData(pagination.current, pagination.pageSize);
    }
  }, [open]);

  // 当表格数据加载完成后，根据 selectedRowKeys 设置 selectedRows
  useEffect(() => {
    if (tableData.length > 0 && selectedRowKeys.length > 0) {
      const rows = tableData.filter((row) =>
        selectedRowKeys.includes(row[rowKey]),
      );
      if (rows.length > 0) {
        setSelectedRows(rows);
      }
    }
  }, [tableData, selectedRowKeys, rowKey]);

  // 表格行选择配置
  const rowSelection: TableRowSelection<any> = {
    type: multiple ? 'checkbox' : 'radio',
    selectedRowKeys,
    onChange: (keys: React.Key[], rows: any[]) => {
      setSelectedRowKeys(keys);
      setSelectedRows(rows);
    },
  };

  // 确认选择
  const handleConfirm = () => {
    if (onChange) {
      if (multiple) {
        // 多选：优先使用 selectedRows 中的 valueField，如果 selectedRowKeys 中有不在 selectedRows 中的，直接使用 key（假设 valueField === rowKey）
        const valuesFromRows = selectedRows.map((row) => row[valueField]);
        const missingKeys = selectedRowKeys.filter(
          (key) => !selectedRows.some((row) => row[rowKey] === key),
        );
        // 如果 valueField 和 rowKey 相同，可以直接使用 selectedRowKeys
        if (valueField === rowKey) {
          onChange(selectedRowKeys);
        } else {
          // 否则，使用 selectedRows 中的值，缺失的用 key 本身
          onChange([...valuesFromRows, ...missingKeys]);
        }
      } else {
        // 单选：返回选中项的 valueField 值
        if (selectedRows.length > 0) {
          onChange(selectedRows[0][valueField]);
        } else if (selectedRowKeys.length > 0) {
          // 如果 valueField 和 rowKey 相同，直接使用 key
          onChange(valueField === rowKey ? selectedRowKeys[0] : selectedRowKeys[0]);
        } else {
          onChange(undefined);
        }
      }
    }
    setSearchText(''); // 清空搜索
    setPagination((prev) => ({ ...prev, current: 1 })); // 重置到第一页
    setOpen(false);
  };

  // 取消选择
  const handleCancel = () => {
    // 恢复为打开 Drawer 时的初始选中状态
    setSelectedRowKeys(initialSelectedKeys);
    // 根据初始选中状态恢复 selectedRows
    if (initialSelectedKeys.length > 0 && tableData.length > 0) {
      const rows = tableData.filter((row) =>
        initialSelectedKeys.includes(row[rowKey]),
      );
      setSelectedRows(rows);
    } else {
      setSelectedRows([]);
    }
    setSearchText(''); // 清空搜索
    setOpen(false);
  };

  // 获取显示文本
  const getDisplayText = () => {
    if (!value) {
      return '';
    }
    if (multiple) {
      if (selectedRows.length > 0) {
        return selectedRows.map((row) => row[displayField]).join(', ');
      }
      // 如果还没有加载到行数据，显示数量
      const count = Array.isArray(value) ? value.length : 0;
      return count > 0 ? `已选择 ${count} 项` : '';
    } else {
      if (selectedRows.length > 0) {
        return selectedRows[0][displayField];
      }
      // 如果还没有加载到行数据，可以显示 value 本身或空
      return '';
    }
  };

  // 清空选择
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onChange) {
      onChange(multiple ? [] : undefined);
    }
    setSelectedRowKeys([]);
    setSelectedRows([]);
  };

  return (
    <>
      <Input
        value={getDisplayText()}
        placeholder={placeholder}
        readOnly
        disabled={disabled}
        suffix={
          <Space>
            {value && (
              <Button
                type="text"
                size="small"
                onClick={handleClear}
                style={{ padding: 0, height: 'auto' }}
              >
                清空
              </Button>
            )}
            <Button
              type="text"
              icon={<SearchOutlined />}
              onClick={() => !disabled && setOpen(true)}
              disabled={disabled}
              style={{ padding: 0, height: 'auto' }}
            />
          </Space>
        }
        onClick={() => !disabled && setOpen(true)}
        style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
      />
      <Drawer
        title={drawerTitle}
        open={open}
        onClose={handleCancel}
        width={drawerWidth}
        footer={
          <Space style={{ float: 'right' }}>
            <Button onClick={handleCancel}>取消</Button>
            <Button type="primary" onClick={handleConfirm}>
              确定
            </Button>
          </Space>
        }
      >
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <Input
            placeholder="搜索..."
            prefix={<SearchOutlined />}
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onPressEnter={() => loadTableData(1, pagination.pageSize)}
            allowClear
          />
          <Table
            columns={columns}
            dataSource={tableData}
            rowKey={rowKey}
            loading={loading}
            rowSelection={rowSelection}
            pagination={{
              current: pagination.current,
              pageSize: pagination.pageSize,
              total: pagination.total,
              showSizeChanger: true,
              showQuickJumper: true,
              showTotal: (total) => `共 ${total} 条`,
              onChange: (page, pageSize) => {
                loadTableData(page, pageSize);
              },
            }}
            scroll={{ x: 'max-content' }}
          />
        </Space>
      </Drawer>
    </>
  );
};

export const ProTableSelect: React.FC<Omit<ProTableSelectProps, 'value' | 'onChange'>> = (
  props,
) => {
  return (
    <ProFormItem {...props}>
      <ProTableSelectInner {...props} />
    </ProFormItem>
  );
};

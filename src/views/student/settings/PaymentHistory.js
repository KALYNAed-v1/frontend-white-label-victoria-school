// ** React Imports
import { Fragment } from 'react'
import { Link } from 'react-router-dom'

// ** Custom Components
import Avatar from '@components/avatar'

// ** Third Party Components
import DataTable from 'react-data-table-component'
import {
  Eye,
  Send,
  Edit,
  Info,
  Copy,
  File,
  Save,
  Trash,
  Printer,
  FileText,
  PieChart,
  Download,
  Clipboard,
  TrendingUp,
  CheckCircle,
  ChevronDown,
  MoreVertical,
  ArrowDownCircle
} from 'react-feather'

// ** Reactstrap Imports
import {
  Card,
  Badge,
  CardTitle,
  CardHeader,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledTooltip,
  UncontrolledDropdown,
  UncontrolledButtonDropdown
} from 'reactstrap'

// ** Avatar Images
import avatar1 from '@src/assets/images/avatars/1-small.png'
import avatar9 from '@src/assets/images/avatars/9-small.png'
import avatar10 from '@src/assets/images/avatars/10-small.png'

// ** Styles
import '@styles/react/apps/app-invoice.scss'
import '@styles/react/libs/tables/react-dataTable-component.scss'

// ** Vars

const data = [
  {
    id: 4987,
    issuedDate: '15 травня 2023',
    client: {
      address: '7777 Mendez Plains',
      company: 'Hall-Robbins PLC',
      companyEmail: 'don85@johnson.com',
      country: 'USA',
      contact: '(616) 865-4180',
      name: 'Jordan Stevenson'
    },
    service: 'Software Development',
    total: 3428,
    avatar: '',
    invoiceStatus: 'Paid',
    balance: '$724',
    dueDate: '23 Apr 2019'
  },
  {
    id: 4988,
    issuedDate: '17 квітня 2023',
    client: {
      address: '04033 Wesley Wall Apt. 961',
      company: 'Mccann LLC and Sons',
      companyEmail: 'brenda49@taylor.info',
      country: 'Haiti',
      contact: '(226) 204-8287',
      name: 'Stephanie Burns'
    },
    service: 'UI/UX Design & Development',
    total: 5219,
    avatar: avatar10,
    invoiceStatus: 'Downloaded',
    balance: 0,
    dueDate: '15 Dec 2019'
  },
  {
    id: 4989,
    issuedDate: '19 березня 2023',
    client: {
      address: '5345 Robert Squares',
      company: 'Leonard-Garcia and Sons',
      companyEmail: 'smithtiffany@powers.com',
      country: 'Denmark',
      contact: '(955) 676-1076',
      name: 'Tony Herrera'
    },
    service: 'Unlimited Extended License',
    total: 3719,
    avatar: avatar1,
    invoiceStatus: 'Paid',
    balance: 0,
    dueDate: '03 Nov 2019'
  },
  {
    id: 4990,
    issuedDate: '06 лютого 2023',
    client: {
      address: '19022 Clark Parks Suite 149',
      company: 'Smith, Miller and Henry LLC',
      companyEmail: 'mejiageorge@lee-perez.com',
      country: 'Cambodia',
      contact: '(832) 323-6914',
      name: 'Kevin Patton'
    },
    service: 'Software Development',
    total: 4749,
    avatar: avatar9,
    invoiceStatus: 'Sent',
    balance: 0,
    dueDate: '11 Feb 2020'
  },
  {
    id: 4991,
    issuedDate: '08 січня 2023',
    client: {
      address: '8534 Saunders Hill Apt. 583',
      company: 'Garcia-Cameron and Sons',
      companyEmail: 'brandon07@pierce.com',
      country: 'Martinique',
      contact: '(970) 982-3353',
      name: 'Mrs. Julie Donovan MD'
    },
    service: 'UI/UX Design & Development',
    total: 4056,
    avatar: avatar10,
    invoiceStatus: 'Draft',
    balance: '$815',
    dueDate: '30 Jun 2019'
  }
]

const columns = [
  {
    name: '#',
    sortable: true,
    minWidth: '107px',
    selector: ({ id }) => id,
    cell: row => `#${row.id}`
  },
  {
    name: 'Total',
    minWidth: '150px',
    selector: ({ total }) => total,
    cell: row => <span>{row.total || 0} UAH</span>
  },
  {
    minWidth: '200px',
    name: 'Issued Date',
    cell: row => row.issuedDate,
    selector: ({ issuedDate }) => issuedDate
  }
]

const PaymentHistory = () => (
  <div className='invoice-list-wrapper'>
    <Card>
      <CardHeader className='py-1'>
        <CardTitle tag='h4'>Історія оплат</CardTitle>
      </CardHeader>
      <div className='invoice-list-dataTable react-dataTable'>
        <DataTable
          noHeader
          responsive
          data={data}
          columns={columns}
          className='react-dataTable'
          sortIcon={<ChevronDown size={10} />}
        />
      </div>
    </Card>
  </div>
)

export default PaymentHistory
